#!/usr/bin/env node
import { existsSync, readFileSync, realpathSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const help = `用法（Node.js >=20，离线运行）
  ai-sub-check pricing [--plan <id>] [--fx <rate>] [--json]
  ai-sub-check diagnose <报错原文...> [--json]
  ai-sub-check --help | -h

两条命令均可用 --data-dir <目录> 指定公开数据。默认依次查找 dist/data、data。
pricing 显示官方美元月价和人民币参考汇率示例，默认 7.25，范围 0.1–1000。
  node bin/ai-sub-check.mjs pricing --plan chatgpt-plus
  node bin/ai-sub-check.mjs diagnose "authentication_required"`;

function dataset(name, dir) {
  const paths = dir === undefined
    ? ["../dist/data/", "../data/"].map((base) => fileURLToPath(new URL(base + name, import.meta.url)))
    : [resolve(dir, name)];
  const file = paths.find((p) => existsSync(p));
  if (!file) throw new Error(`缺少 ${name}，请先构建或用 --data-dir 指定数据目录。`);
  try {
    const data = JSON.parse(readFileSync(file, "utf8"));
    if (data.schemaVersion !== 1 || data.license !== "CC-BY-4.0") throw new Error();
    return data;
  } catch {
    throw new Error(`无法读取公开数据 ${name}，请检查格式与版本。`);
  }
}

export function pricing({ plans, updatedAt }, { plan, fx = "7.25" } = {}) {
  const rate = Number(fx);
  if (!Number.isFinite(rate) || rate < 0.1 || rate > 1000) throw new Error("--fx 需要 0.1–1000 的有效汇率。");
  const selected = plans.filter(({ id }) => plan === undefined || id === plan);
  if (!selected.length) throw new Error("未知套餐，请运行 pricing 查看可用 ID。");
  return {
    updatedAt, fx: rate, note: "参考汇率示例（非合作渠道实时价）",
    plans: selected.map(({ id, labelZh, usd }) => {
      const cny = Math.round(Math.round(usd * 100) * rate) / 100;
      return { id, labelZh, usd, cny };
    })
  };
}

const stopwords = new Set([
  "billing", "error", "errors", "payment", "account", "card", "unknown", "failed", "failure", "unable",
  "check", "please", "subscription", "method", "verification", "complete", "incomplete", "unavailable",
  "the", "for", "and", "can", "may", "out", "have", "been", "from", "after", "also", "this", "message",
  "trigger", "used", "your", "has", "are", "couldn", "isn", "already", "too", "many"
]);
const technicalCode = /^(?=[a-z0-9_-]*\d)(?=[a-z0-9_-]*[a-z])[a-z0-9_-]{3,}$/i;

function domainTerms(text) {
  // Only count whole Chinese domain terms. Sliding pairs turn 此账号不支持 into 此账 + 号不.
  const tokens = text.toLowerCase().match(/[a-z0-9_-]{3,}|银行|拒付|被拒|身份|未付|账单|续费|扣款|虚拟卡|野卡|停服|地区|国家|资格|手机|短信|限流|访问|受限|容量/g);
  return new Set(tokens?.filter((term) => !stopwords.has(term)));
}

function matchTerms(rules, query) {
  const terms = [...domainTerms(query)];
  const scores = rules.map((rule) => {
    const words = domainTerms([rule.titleZh, rule.titleEn, ...rule.exactTriggers].join(" "));
    const hits = terms.filter((term) => words.has(term));
    return { rule, count: hits.length, hasCode: hits.some((term) => technicalCode.test(term)) };
  });
  const codes = scores.filter((score) => score.hasCode);
  if (codes.length === 1) return codes[0].rule;
  const best = Math.max(...scores.map((score) => score.count));
  const winners = scores.filter((score) => score.count === best);
  if (best >= 2 && winners.length === 1) return winners[0].rule;
}

function matchesPattern({ matchPattern }, message) {
  if (typeof matchPattern !== "string" || !matchPattern.trim()) return false;
  try {
    return new RegExp(matchPattern, "i").test(message);
  } catch {
    return false;
  }
}

export function diagnose({ rules }, text) {
  const message = text.trim().normalize("NFKC").replaceAll("’", "'").replace(/\s+/g, " ");
  if (!message) throw new Error("请提供报错原文。");
  const query = message.toLowerCase();
  const includes = (value) => query.includes(value.toLowerCase());
  const match = rules.find((rule) => rule.exactTriggers.some(includes))
    ?? rules.find((rule) => matchesPattern(rule, message))
    ?? rules.find(({ titleZh, titleEn }) => includes(titleZh) || includes(titleEn))
    ?? matchTerms(rules, query);
  if (!match) return {
    id: null, message: "未找到明确匹配，请用完整报错原文重试或打开诊断器。",
    guideUrl: "https://aisubguide.com/tools/error-diagnostics/"
  };
  const { id, titleZh, rootCauseZh, stepsZh, guideUrl } = match;
  const { pathname } = new URL(guideUrl);
  if (!/^\/guides\/[a-z0-9-]+\/$/.test(pathname)) throw new Error("指南路径无效。");
  return { id, titleZh, rootCauseZh, stepsZh, guideUrl: "https://aisubguide.com" + pathname };
}

function format(result) {
  if (result.plans) return [
    `官方美元月价 · ${result.updatedAt} · ${result.note} 1 USD = ${result.fx} CNY`,
    ...result.plans.map((p) => `${p.id}  ${p.labelZh} ≈ ¥${p.cny.toFixed(2)}/月`)
  ].join("\n");
  if (!result.id) return result.message + "\n" + result.guideUrl;
  return [result.titleZh, result.rootCauseZh, ...result.stepsZh.map((s, i) => `${i + 1}. ${s}`), result.guideUrl].join("\n");
}

function main(args) {
  let parsed;
  try {
    parsed = parseArgs({ args, allowPositionals: true, options: {
      help: { type: "boolean", short: "h" }, json: { type: "boolean" },
      "data-dir": { type: "string" }, plan: { type: "string" }, fx: { type: "string" }
    } });
  } catch {
    throw new Error("选项无效或缺少参数，请用 --help 查看用法。");
  }
  const { values, positionals: [command, ...text] } = parsed;
  if (values.help) return console.log(help);
  const dir = values["data-dir"];
  if (dir !== undefined && !dir.trim()) throw new Error("请提供数据目录。");
  let result;
  if (command === "pricing" && !text.length) {
    result = pricing(dataset("ai-sub-pricing.json", dir), values);
  } else if (command === "diagnose" && values.plan === undefined && values.fx === undefined) {
    result = diagnose(dataset("payment-error-matrix.json", dir), text.join(" "));
  } else {
    throw new Error("命令或参数无效，请用 --help 查看用法。");
  }
  const output = values.json ? JSON.stringify(result, null, 2) : format(result);
  const plain = result.guideUrl ? output.replace(result.guideUrl, "") : output;
  if (/\/go\/|:\/\/|\w+\.[a-z]{2,}\b/i.test(plain)) throw new Error("公开数据含非预期链接。");
  console.log(output);
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}

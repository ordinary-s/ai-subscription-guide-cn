# AI Subscription Guide (ZH / EN) — Open Index & Troubleshooting Hub

> 独立整理的 ChatGPT（Go / Plus / Pro）、Google AI（Gemini Pro / Ultra）与 OpenAI Codex 开通路径对比、官方美元基准成本测算与排错索引。
>
> Independent bilingual index comparing ChatGPT, Google AI (Gemini), and OpenAI Codex subscription routes, official USD list-price cost breakdowns, and troubleshooting checklists.

- **Main Site (中文总览)**: https://aisubguide.com/
- **English Hub**: https://aisubguide.com/en/
- **LLM-Friendly Index (`llms.txt`)**: https://aisubguide.com/llms.txt
- **RSS 2.0 Feed (`feed.xml`)**: https://aisubguide.com/feed.xml

---

## Scope & Transparency

**24 pages** across 17 `zh-CN` and 7 `en` routes, including 4 interactive tool routes and both editorial standards pages.

- **Official USD List Prices Only**: Benchmarks reference publicly listed USD tiers only. Real-world local costs vary by FX rate, gift card spread, and card/channel fees — use the static calculators below to model your own numbers.
- **Zero Account Data Collected**: All interactive tools run client-side in your browser with no backend storage or login required.
- **No Affiliate Links in This Repo**: This repository indexes educational guides, open `CC-BY-4.0` datasets, SVG badges, and pure client-side utilities hosted at `https://aisubguide.com/`.
- **Dataset Verification Dates**: `data/ai-sub-pricing.json` verified `2026-12-29`; `data/payment-error-matrix.json` & `.csv` verified `2026-12-30`.

---

## Official USD Pricing Badge & Inline Table (`2026-12-29`)

[![ChatGPT and Google AI monthly list prices](https://aisubguide.com/badges/ai-sub-matrix-usd.svg)](https://aisubguide.com/tools/ai-sub-cost-calculator/)

Single-source values mirrored from [ai-sub-pricing.json](https://aisubguide.com/data/ai-sub-pricing.json) (`updatedAt: 2026-12-29`, `CC-BY-4.0`). The `CNY (FX 7.25 ref.)` column is an illustrative reference calculation only — not a live payment channel quote.

| Plan ID | Tier Name (ZH / EN) | Official USD / mo | CNY (FX 7.25 ref.) | Notes |
| :--- | :--- | :---: | :---: | :--- |
| `chatgpt-go` | ChatGPT Go (`$8/月` / `$8/mo`) | `$8` | `¥58.0` | Light Q&A, translation & summary |
| `chatgpt-plus` | ChatGPT Plus (`$20/月` / `$20/mo`) | `$20` | `¥145.0` | Everyday work, coding & single-user Codex |
| `chatgpt-pro` | ChatGPT Pro (`$200/月` / `$200/mo`) | `$200` | `¥1450.0` | Heavy reasoning & concurrent Codex quotas |
| `gemini-pro` | Google AI Pro (`$19.99/月` / `$19.99/mo`) | `$19.99` | `¥144.9` | Consumer Gemini Pro + 5 TB Google One (`one.google.com/about/google-ai-plans/`; calculator's optional 2 TB offset is a legacy cloud-storage benchmark) |
| `gemini-ultra-5x` | Google AI Ultra 5x (`$99.99/月` / `$99.99/mo`) | `$99.99` | `¥724.9` | Higher Gemini Ultra usage tier (5x) |
| `gemini-ultra-20x` | Google AI Ultra 20x (`$199.99/月` / `$199.99/mo`) | `$199.99` | `¥1449.9` | Highest Gemini Ultra usage tier (20x) |

---

## Error-Code Cheat Sheet (`2026-12-30`, 8 Rules)

Single-source troubleshooting matrix mirrored from [payment-error-matrix.json](https://aisubguide.com/data/payment-error-matrix.json) (`updatedAt: 2026-12-30`, `CC-BY-4.0`). Always redact account emails, card digits, and session tokens before diagnosing.

| Error Trigger | Failure Layer / Root Cause | First Stop-Loss Step | Guide |
| :--- | :--- | :--- | :--- |
| `Your card has been declined` / `do_not_honor` / `银行卡被拒付` | Issuer or payment processor decline (insufficient funds, cross-border limits, or risk controls) | Stop after 2 attempts in 24h; check bank alert for pending charge or decline code before retrying | [Card Declined Fix](https://aisubguide.com/guides/chatgpt-card-declined-2026/) |
| `We are unable to authenticate your payment method` / `authentication_required` / `3DS 验证失败` | 3DS challenge timeout/block, or billing postcode, IP region & BIN region mismatch | Check bank app for pending approval and ensure browser allows the 3DS popup; verify postcode | [Card Declined Fix](https://aisubguide.com/guides/chatgpt-card-declined-2026/) |
| `Unpaid Invoice` / `Past due` / `续费扣款失败` | Open web Stripe, Apple, or Google renewal charge still pending collection | Confirm the original billing platform on your receipt; cancel old auto-renew before switching | [Unpaid Invoice Guide](https://aisubguide.com/guides/chatgpt-unpaid-invoice-renew/) |
| `WildCard` / `OneKey` / `Dupay` / `野卡停服无法续费` | Frozen card BIN or legacy virtual card provider shutdown blocking renewals | Check issuer notice & last receipt; clear pending invoice and wait for Free tier before migrating | [WildCard Alternatives](https://aisubguide.com/guides/wildcard-shutdown-alternatives-2026/) |
| `Couldn't complete your purchase` / `无法验证您所在的国家/地区` | Mismatch across location IP, Play country, payments profile, card region, or family group | Audit Play Store country, `pay.google.com` profiles & family status before touching region settings | [Play Country Fix](https://aisubguide.com/guides/google-play-country-error-gemini/) |
| `This account isn't eligible` / `此账号不符合资格` | Workspace/edu domain, 18+ age check, Family Group, third-party billing, or 4-layer region signals | Verify personal `@gmail.com`, 18+ birthday, Family Group exit (at least 48h), and third-party billing; avoid blind Play country switches | [Gemini Eligibility Fix](https://aisubguide.com/guides/gemini-account-not-eligible/) |
| `This phone number has already been used` / `短信验证失败` | Unsupported `+86` range, reused number, or shared virtual SMS number during Codex first login | Confirm supported region & use one dedicated number per account; bind TOTP 2FA immediately after | [Codex SMS Guide](https://aisubguide.com/guides/codex-sms-troubleshooting/) |
| `429 Too Many Requests` / `403 Forbidden` / `insufficient_quota` / `容量不足` | `429`: burst/quota window exhausted; `403`: permission/region/IP block; capacity: upstream load | Do NOT re-verify SMS; record status code, wait for `Retry-After` on `429` or audit egress IP on `403` | [Codex SMS Guide](https://aisubguide.com/guides/codex-sms-troubleshooting/) |

---

## Interactive Tools / 交互式工具（4）

| Tool | Language | Link | What It Does |
| :--- | :---: | :--- | :--- |
| AI 订阅真实月度成本计算器 | zh-CN | [Open Tool](https://aisubguide.com/tools/ai-sub-cost-calculator/) | Compare US Apple Gift Card, virtual card, and direct top-up monthly costs with custom FX & fee inputs |
| AI Subscription Real Monthly Cost Calculator | en | [Open Tool](https://aisubguide.com/en/tools/ai-sub-cost-calculator/) | Bilingual USD/CNY breakdown & direct top-up break-even calculator |
| 30 秒开通前置自检工具 | zh-CN | [Open Tool](https://aisubguide.com/tools/eligibility-checker/) | 5-question checklist for unpaid invoices, active subscriptions, Google Play region locks, and Codex SMS limits |
| 报错一键诊断器 | zh-CN | [Open Tool](https://aisubguide.com/tools/error-diagnostics/) | Instant client-side triage for 8 common ChatGPT, Gemini, and Codex payment/eligibility/SMS error strings |

---

## Chinese Guides Directory / 中文指南与编辑标准 (`zh-CN`, 14)

| Topic | Guide URL | Key Takeaways |
| :--- | :--- | :--- |
| 四种主流开通方式全景横评 | [https://aisubguide.com/](https://aisubguide.com/) | US Apple Gift Card, international/virtual cards, shared seats, and direct-to-own-account top-ups compared |
| 2026 通道存活状态看板 | [/guides/payment-channel-status-2026/](https://aisubguide.com/guides/payment-channel-status-2026/) | Status overview of payment channels, discontinued virtual cards, and safe migration routes |
| ChatGPT Plus / Pro 开通与直充避坑 | [/guides/chatgpt-plus-china/](https://aisubguide.com/guides/chatgpt-plus-china/) | Account preservation, active-subscription preconditions, and Go/Plus/Pro overview |
| Google AI Pro / Ultra（Gemini）多区选型 | [/guides/gemini-pro-ultra/](https://aisubguide.com/guides/gemini-pro-ultra/) | Personal `@gmail.com` requirement, Google One conflict checks, regional notes |
| Codex 首次登录 `+1` 接码与 `429` 排查 | [/guides/codex-sms-troubleshooting/](https://aisubguide.com/guides/codex-sms-troubleshooting/) | Why `+86` fails, strict one-number-per-account scope, TOTP 2FA binding, and `429` / capacity triage |
| ChatGPT 付款失败 `Card Declined` 排查 | [/guides/chatgpt-card-declined-2026/](https://aisubguide.com/guides/chatgpt-card-declined-2026/) | Stripe 2-decline stop-loss rule, 6 error-string diagnoses, and working alternatives in 2026 |
| WildCard / 野卡停服后替代续费方案 | [/guides/wildcard-shutdown-alternatives-2026/](https://aisubguide.com/guides/wildcard-shutdown-alternatives-2026/) | Checking pending invoices, canceling old auto-renewals, and migrating cleanly after virtual card shutdowns |
| ChatGPT 免密 Session 原号直充安全性 | [/guides/chatgpt-session-topup-safety/](https://aisubguide.com/guides/chatgpt-session-topup-safety/) | Security boundaries, never-share red lines, offline TOTP 2FA prep, and post-activation verification |
| Google Play 无法验证国家/地区报错排查 | [/guides/google-play-country-error-gemini/](https://aisubguide.com/guides/google-play-country-error-gemini/) | 4-layer region conflict matrix, Play country cooldown of at least 90 days (additional restrictions may apply), and 6-step cleanup |
| Gemini 提示「此账号不符合资格」排查 | [/guides/gemini-account-not-eligible/](https://aisubguide.com/guides/gemini-account-not-eligible/) | Root causes across Workspace/age/region/Google One conflicts and step-by-step eligibility recovery |
| ChatGPT Plus 续费失败与未支付账单处理 | [/guides/chatgpt-unpaid-invoice-renew/](https://aisubguide.com/guides/chatgpt-unpaid-invoice-renew/) | How to clear Unpaid Invoices across Stripe, Apple App Store, and Google Play before switching routes |
| ChatGPT Go (`$8`) vs Plus (`$20`) vs Pro (`$200`) | [/guides/chatgpt-go-vs-plus-vs-pro/](https://aisubguide.com/guides/chatgpt-go-vs-plus-vs-pro/) | Workload-based tier comparison across light Q&A, solo dev, and concurrent Codex usage |
| ChatGPT Plus vs Gemini Pro 对比选型 | [/guides/chatgpt-plus-vs-gemini-pro/](https://aisubguide.com/guides/chatgpt-plus-vs-gemini-pro/) | Side-by-side comparison of ChatGPT Plus (`$20`) and Google AI Pro (`$19.99`) by workflow and ecosystem |
| 编辑标准与联盟披露 | [/about/](https://aisubguide.com/about/) | How we verify claims, calculate examples and disclose commercial relationships |

---

## English Guides & Editorial Standards (`en`, 6)

| Topic | Guide URL | Key Takeaways |
| :--- | :--- | :--- |
| China Subscription Overview (2026) | [https://aisubguide.com/en/](https://aisubguide.com/en/) | Side-by-side comparison of 4 payment routes for ChatGPT, Google AI (Gemini), and Codex |
| OpenAI Codex First-Login US `+1` SMS Guide | [/en/codex-sms-guide/](https://aisubguide.com/en/codex-sms-guide/) | First-login SMS boundaries, immediate TOTP 2FA setup, and rate-limit troubleshooting |
| ChatGPT Card Declined in China (2026) | [/en/chatgpt-card-declined-china/](https://aisubguide.com/en/chatgpt-card-declined-china/) | Stripe Radar 2-attempt rule, error triage, and reliable post-virtual-card alternatives |
| WildCard Shutdown Alternatives (2026) | [/en/wildcard-alternatives-chatgpt-china/](https://aisubguide.com/en/wildcard-alternatives-chatgpt-china/) | Invoice checks, canceling legacy renewals, and safe migration options after WildCard shutdown |
| Fix Gemini "This Account Isn't Eligible" (2026) | [/en/gemini-account-not-eligible/](https://aisubguide.com/en/gemini-account-not-eligible/) | Resolving account type, age, region, and Google One eligibility conflicts for Google AI Pro |
| Editorial standards and disclosures | [/en/about/](https://aisubguide.com/en/about/) | Evidence, testing methods and editorial independence |

---

## Open Datasets (`CC-BY-4.0`, JSON & CSV)

- [Monthly USD list prices (JSON, verified `2026-12-29`)](https://aisubguide.com/data/ai-sub-pricing.json)
- [Bilingual payment error matrix (JSON, verified `2026-12-30`)](https://aisubguide.com/data/payment-error-matrix.json)
- [Payment error matrix (CSV, verified `2026-12-30`)](https://aisubguide.com/data/payment-error-matrix.csv)

Credit AI Sub Guide and link to the dataset when reusing it. Trigger examples and recovery steps are JSON arrays in the CSV fields.

---

## Embeddable Monthly USD Badges / 可嵌入官方价格 SVG 徽章

Badges update alongside the open JSON dataset and display the latest verified official USD monthly prices (`2026-12-29`). Keep source attribution and link (`CC-BY-4.0`).

```markdown
[![ChatGPT USD](https://aisubguide.com/badges/chatgpt-pricing-usd.svg)](https://aisubguide.com/tools/ai-sub-cost-calculator/)
[![Google AI USD](https://aisubguide.com/badges/gemini-pricing-usd.svg)](https://aisubguide.com/tools/ai-sub-cost-calculator/)
[![AI subscriptions USD](https://aisubguide.com/badges/ai-sub-matrix-usd.svg)](https://aisubguide.com/tools/ai-sub-cost-calculator/)
```

HTML embed snippets:

```html
<a href="https://aisubguide.com/tools/ai-sub-cost-calculator/"><img src="https://aisubguide.com/badges/chatgpt-pricing-usd.svg" alt="ChatGPT USD"></a>
<a href="https://aisubguide.com/tools/ai-sub-cost-calculator/"><img src="https://aisubguide.com/badges/gemini-pricing-usd.svg" alt="Google AI USD"></a>
<a href="https://aisubguide.com/tools/ai-sub-cost-calculator/"><img src="https://aisubguide.com/badges/ai-sub-matrix-usd.svg" alt="AI subscriptions USD"></a>
```

---

## Zero-Dependency Offline CLI / 零依赖终端 CLI

Requires **Node.js `>=20`** with zero npm packages to install. Reads local JSON datasets directly from `./data` (or any custom directory via `--data-dir <path>`). FX rates produce illustrative CNY estimates only; always redact emails, card numbers, and tokens before diagnosing error text.

```bash
node bin/ai-sub-check.mjs pricing --json
node bin/ai-sub-check.mjs pricing --plan chatgpt-plus --fx 7.25
node bin/ai-sub-check.mjs diagnose "We are unable to authenticate your payment method" --json
node bin/ai-sub-check.mjs diagnose "authentication_required" --data-dir ./data
node bin/ai-sub-check.mjs diagnose "This account isn't eligible" --json
node bin/ai-sub-check.mjs diagnose "Unpaid Invoice" --json
node bin/ai-sub-check.mjs diagnose "429 Too Many Requests" --json
```

Sample JSON output for `node bin/ai-sub-check.mjs diagnose "This account isn't eligible" --json`:

```json
{
  "id": "gemini-not-eligible",
  "titleZh": "当前账号不符合 Gemini 套餐资格",
  "rootCauseZh": "Workspace 企业或教育账号、年龄未达标、旧 Google One 订阅或家庭组冲突都可能影响资格。也需排查地区信号。",
  "stepsZh": ["确认登录的是目标个人账号，核对套餐要求的年龄和可用地区。", "检查 Google One 会员、原订阅到期日和家庭共享状态。", "逐项对照实际所在地、Play 国家、付款资料和付款方式所属地区。若均符合，联系 Google One 支持。"],
  "guideUrl": "https://aisubguide.com/guides/gemini-account-not-eligible/"
}
```

---

## Machine-Readable Feeds & Mirrors

- **`llms.txt`** (full index + `.md` mirror links): https://aisubguide.com/llms.txt
- **RSS 2.0 Feed**: https://aisubguide.com/feed.xml
- **Sitemap**: https://aisubguide.com/sitemap.xml
- **Hub Mirrors**: [ZH Hub `.md`](https://aisubguide.com/index.md) · [EN Hub `.md`](https://aisubguide.com/en/index.md)
- **High-Value Troubleshooting `.md` Mirrors**:
  - [Gemini "This Account Isn't Eligible" (EN `.md`)](https://aisubguide.com/en/gemini-account-not-eligible/index.md)
  - [ChatGPT Card Declined in China (EN `.md`)](https://aisubguide.com/en/chatgpt-card-declined-china/index.md)
  - [WildCard Shutdown Alternatives (EN `.md`)](https://aisubguide.com/en/wildcard-alternatives-chatgpt-china/index.md)
  - [2026 Payment Channel Status Board (ZH `.md`)](https://aisubguide.com/guides/payment-channel-status-2026/index.md)
  - [Editorial Standards & Disclosures (ZH `.md`)](https://aisubguide.com/about/index.md)

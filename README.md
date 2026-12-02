# Nulltrace Privacy Kit — Open Scoring Logic, MV3 Audit & Proxy Anti-Leak Rules

> **Official public rules, scoring reference, and permission audit repository maintained by [Tokenbeez](https://nulltrace.tokenbeez.com/)**  
> *(Hosted under maintainer account `@xpaier` for the Nulltrace project by Tokenbeez.)*

[![Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-Install_Free-10b981?logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/nulltrace-dns-webrtc-leak/meocdhhiconlpjcbedkohiojogkjhiog)
[![Microsoft Edge Add-ons](https://img.shields.io/badge/Edge_Add--ons-Install_Free-0ea5e9?logo=microsoftedge&logoColor=white)](https://microsoftedge.microsoft.com/addons/detail/gmidfccfjjkgfgopgjjiaalmmhehmfpa)
[![Free Leak Test](https://img.shields.io/badge/Free_Leak_Test-Zero_Ads-34d399)](https://nulltrace.tokenbeez.com/leak-test/?lang=en)

Nulltrace is a zero-log browser leak diagnostic and native hardening tool built for remote engineers, cross-border QA teams, and privacy-conscious VPN/proxy users.

This repository publishes:
1. **Our exact deterministic scoring & false-positive filter code** ([`docs/scoring-reference.ts`](./docs/scoring-reference.ts))
2. **Our transparent permission & Chrome API scope audit** ([`docs/SCORING_AND_PERMISSIONS.md`](./docs/SCORING_AND_PERMISSIONS.md))
3. **6 MIT-licensed proxy anti-leak rule templates** ([`rules/`](./rules/))

---

## Free Web Diagnostics (No Install Required · Zero Ads · Zero Cookies)

| Tool | What It Checks | Direct Link |
| :--- | :--- | :--- |
| **Full Privacy Leak Test** | Real upstream DNS resolvers (90s volatile RAM), WebRTC & `198.18.0.0/15` FakeIP/TUN filter, IPv6 bypass, timezone drift, masked PNG export | [nulltrace.tokenbeez.com/leak-test/](https://nulltrace.tokenbeez.com/leak-test/?lang=en) · [中文版](https://nulltrace.tokenbeez.com/leak-test/?lang=zh-CN) |
| **WebRTC IP Leak Test** | STUN ICE public `srflx` exposure while filtering standard mDNS (`.local`) & FakeIP/TUN addresses | [nulltrace.tokenbeez.com/webrtc-leak-test/](https://nulltrace.tokenbeez.com/webrtc-leak-test/?lang=en) · [中文版](https://nulltrace.tokenbeez.com/webrtc-leak-test/?lang=zh-CN) |
| **IP & Network Purity Check** | Datacenter vs. residential ASN classification, timezone parity, global SaaS/AI endpoint latency | [nulltrace.tokenbeez.com/ai-ip-check/](https://nulltrace.tokenbeez.com/ai-ip-check/?lang=en) · [中文版](https://nulltrace.tokenbeez.com/ai-ip-check/?lang=zh-CN) |
| **Technical Guides** | 15 bilingual troubleshooting guides (DNS, WebRTC, IPv6, TLS ECH, FakeIP/TUN diagnostics) | [nulltrace.tokenbeez.com/guides/](https://nulltrace.tokenbeez.com/guides/) |

---

## Open Scoring & Permission Verification

Privacy tools should never ask you to trust a black-box score or opaque browser permissions:

- **Scoring & False-Positive Reference Code**: [`docs/scoring-reference.ts`](./docs/scoring-reference.ts) — exact 100-point deduction weights and `mDNS (.local)` / `RFC 2544 (198.18.0.0/15)` / `CGNAT (100.64.0.0/10)` virtual-interface filters.
- **Full Scoring Table, MV3 Manifest Verification & Chrome API Scope**: [`docs/SCORING_AND_PERMISSIONS.md`](./docs/SCORING_AND_PERMISSIONS.md) — documents exact Chrome `privacy.network` flags (`networkPredictionEnabled`, `disable_non_proxied_udp`), honest OS/DoH routing boundaries, and the **TUN mode Meet/Zoom 1-click rollback**.
- **Audit Methodology**: [`docs/AUDIT_METHODOLOGY.md`](./docs/AUDIT_METHODOLOGY.md)

### Strictly 7 Manifest V3 Permissions — Zero Webpage Reads

```json
"permissions": [
  "privacy", "proxy", "storage", "alarms",
  "declarativeNetRequest", "browsingData", "notifications"
]
```

**Omitted by design:** `host_permissions`, `<all_urls>`, `tabs`, `scripting`, `history`, and `content_scripts`.

---

## 6 MIT-Licensed Proxy Anti-Leak Rule Templates

Chrome's `privacy` API stops browser DNS prefetching and non-proxied WebRTC UDP, but cannot control OS/core DNS routing. Use these clean, drop-in templates to fix proxy-level DNS leaks, then verify at [nulltrace.tokenbeez.com/leak-test/](https://nulltrace.tokenbeez.com/leak-test/?lang=en):

| Client / Core | Template File | Highlights |
| :--- | :--- | :--- |
| **Clash / Mihomo** | [`rules/clash-mihomo-zero-leak.yaml`](./rules/clash-mihomo-zero-leak.yaml) | TUN + FakeIP (`198.18.0.1/16`) + encrypted DoH + IPv6 disabled |
| **Sing-box (1.10+)** | [`rules/singbox-zero-leak.json`](./rules/singbox-zero-leak.json) | Remote DoH via proxy detour + `ipv4_only` + strict TUN routing |
| **Surge (macOS / iOS)** | [`rules/surge-zero-leak.conf`](./rules/surge-zero-leak.conf) | Encrypted DoH following outbound mode + DNS hijack + IPv6 disabled |
| **Loon (iOS / macOS)** | [`rules/loon-zero-leak.conf`](./rules/loon-zero-leak.conf) | DoH + STUN disabled + IPv6 off + private subnet bypass |
| **Shadowrocket (iOS)** | [`rules/shadowrocket-zero-leak.conf`](./rules/shadowrocket-zero-leak.conf) | Strict DoH + disabled system DNS fallback + DNS hijack |
| **Xray-core / v2rayN** | [`rules/xray-zero-leak.json`](./rules/xray-zero-leak.json) | `UseIPv4` DNS strategy + `disableFallback` + port 53 proxy routing |

---

## Install Browser Extension

- **Chrome Web Store**: [Nulltrace: DNS & WebRTC Leak Shield](https://chromewebstore.google.com/detail/nulltrace-dns-webrtc-leak/meocdhhiconlpjcbedkohiojogkjhiog)
- **Microsoft Edge Add-ons**: [Nulltrace: DNS & WebRTC Leak Shield](https://microsoftedge.microsoft.com/addons/detail/gmidfccfjjkgfgopgjjiaalmmhehmfpa)
- **Website**: [https://nulltrace.tokenbeez.com/](https://nulltrace.tokenbeez.com/) · [简体中文](https://nulltrace.tokenbeez.com/zh-cn/)

## Feedback & Challenges

Think a deduction weight in [`scoring-reference.ts`](./docs/scoring-reference.ts) is unfair, or spotted a false positive on a specific VPN/proxy core or browser build? Open an Issue or PR here, or email `nulltrace@tokenbeez.com`.

## License

The rule templates, reference scoring code, and documentation in this repository are licensed under the [MIT License](./LICENSE). The packaged Nulltrace browser extension and hosted probe service remain proprietary software © 2026 Tokenbeez.

# Nulltrace Privacy Kit — Zero-Log DNS, WebRTC, IPv6 & TLS ECH Anti-Leak Rules

> **Free Zero-Log Web Diagnostics & Proxy Hardening Templates by [Tokenbeez](https://nulltrace.tokenbeez.com/)**

[![Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-v1.3.0-10b981?logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/nulltrace-dns-webrtc-leak/meocdhhiconlpjcbedkohiojogkjhiog)
[![Microsoft Edge Add-ons](https://img.shields.io/badge/Edge_Add--ons-v1.3.0-0ea5e9?logo=microsoftedge&logoColor=white)](https://microsoftedge.microsoft.com/addons/detail/gmidfccfjjkgfgopgjjiaalmmhehmfpa)
[![Free Leak Test](https://img.shields.io/badge/Free_Leak_Test-Zero_Ads-34d399)](https://nulltrace.tokenbeez.com/leak-test/?lang=en)

Nulltrace is a zero-log privacy diagnostic & browser leak-hardening suite designed for VPN/proxy users, remote engineers, and AI power users (Claude, ChatGPT, Gemini, Stripe).

---

## Live Free Web Diagnostics (No Install Required · Zero Ads · Zero Cookies)

| Tool | What It Checks | Direct Link |
| :--- | :--- | :--- |
| **Full Privacy Leak Test** | Real upstream DNS resolvers (90s RAM TTL), WebRTC & `198.18.0.0/15` FakeIP TUN, IPv6 bypass, timezone drift, PNG export | [nulltrace.tokenbeez.com/leak-test/](https://nulltrace.tokenbeez.com/leak-test/?lang=en) · [中文版](https://nulltrace.tokenbeez.com/leak-test/?lang=zh-CN) |
| **AI IP Purity & Risk Checker** | Datacenter vs. Residential ASN, Claude / ChatGPT policy regions, timezone alignment, 5-platform live latency | [nulltrace.tokenbeez.com/ai-ip-check/](https://nulltrace.tokenbeez.com/ai-ip-check/?lang=en) · [中文版](https://nulltrace.tokenbeez.com/ai-ip-check/?lang=zh-CN) |
| **WebRTC IP Leak Test** | STUN ICE public/local IP exposure, mDNS obfuscation, FakeIP/TUN vs. real ISP leak separation | [nulltrace.tokenbeez.com/webrtc-leak-test/](https://nulltrace.tokenbeez.com/webrtc-leak-test/?lang=en) · [中文版](https://nulltrace.tokenbeez.com/webrtc-leak-test/?lang=zh-CN) |
| **Privacy & Leak Guides** | 15 bilingual troubleshooting guides (DNS, WebRTC, IPv6, Clash FakeIP, TLS ECH, AI ban prevention) | [nulltrace.tokenbeez.com/guides/](https://nulltrace.tokenbeez.com/guides/) |

---

## Why Only 7 Minimal MV3 Permissions?

Unlike bloated privacy extensions that demand `<all_urls>`, `tabs`, or `scripting` (which let an extension read every webpage you visit), **Nulltrace uses strictly 7 minimal Manifest V3 permissions**:

- `privacy` — Lock native `webRTCIPHandlingPolicy` (`disable_non_proxied_udp`)
- `proxy` — Inspect active browser proxy configuration (read-only diagnostics)
- `storage` — Store local settings & 7-day drift timeline encrypted with device-local AES-GCM 256-bit keys
- `alarms` — Schedule 15-minute background exit-drift checks (Pro)
- `declarativeNetRequest` — Static tracker-blocking ruleset with zero page-content inspection
- `browsingData` — Optional 1-click browser DNS/cache flush during troubleshooting
- `notifications` — Optional exit-drift & leak alerts

**Zero `<all_urls>` · Zero `tabs` · Zero `scripting` · Zero tracking cookies · Zero disk logs.**

---

## Ready-to-Use Proxy Anti-Leak Rule Templates

Drop-in hardening snippets included in this repository:

- [`rules/clash-mihomo-zero-leak.yaml`](./rules/clash-mihomo-zero-leak.yaml) — Clash / Mihomo TUN + FakeIP + DoH strict anti-leak config
- [`rules/singbox-zero-leak.json`](./rules/singbox-zero-leak.json) — Sing-box remote DoH + FakeIP + IPv6 block snippet
- [`rules/surge-zero-leak.conf`](./rules/surge-zero-leak.conf) — Surge macOS/iOS encrypted DNS + IPv6/WebRTC hardening snippet
- [`docs/AUDIT_METHODOLOGY.md`](./docs/AUDIT_METHODOLOGY.md) — Transparent technical breakdown of our DNS, WebRTC, IPv6, TLS ECH, and AI purity checks

---

## Install Browser Extension

- **Chrome Web Store**: [Nulltrace: DNS & WebRTC Leak Shield](https://chromewebstore.google.com/detail/nulltrace-dns-webrtc-leak/meocdhhiconlpjcbedkohiojogkjhiog)
- **Microsoft Edge Add-ons**: [Nulltrace: DNS & WebRTC Leak Shield](https://microsoftedge.microsoft.com/addons/detail/gmidfccfjjkgfgopgjjiaalmmhehmfpa)
- **Official Website**: [https://nulltrace.tokenbeez.com/](https://nulltrace.tokenbeez.com/) · [简体中文官网](https://nulltrace.tokenbeez.com/zh-cn/)

## Feedback & Issues

Found a false positive on a specific proxy core, ISP, or browser build? Open an Issue in this repository or email `nulltrace@tokenbeez.com`.

## License

The proxy rule templates and documentation in this repository are licensed under the [MIT License](./LICENSE). The Nulltrace browser extension and hosted probe service remain proprietary software © 2026 Tokenbeez.

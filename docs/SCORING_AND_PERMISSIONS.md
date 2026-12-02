# Nulltrace Open Scoring Formula & Manifest Permission Verification

> Privacy tools should never ask you to trust a black box. Every deduction in Nulltrace's Privacy Score and AI IP Purity Score—and every Manifest V3 permission requested by the extension—is documented below so you can verify it yourself in under 60 seconds.

---

## 1. Transparent Privacy & Risk Scoring Formula

Both the Nulltrace browser extension (`probeEngine.ts`) and the free web diagnostic (`/leak-test/`) use the exact same deterministic scoring model starting from **`100`**:

| Signal Checked | Condition | Deduction | Why It Matters |
| :--- | :--- | :---: | :--- |
| **Authoritative DNS Leak** | Upstream resolver country mismatches exit IP | `-45` | Reveals true ISP/location despite active VPN/proxy |
| **WebRTC Public IP Leak** | STUN ICE exposes a public IP differing from HTTP exit | `-25` | Bypasses HTTP/SOCKS5 proxies over UDP (`198.18.0.0/15` FakeIP/TUN is **not** penalized) |
| **IPv6 Dual-Stack Bypass** | Public IPv6 leaks outside an IPv4-only tunnel | `-20` | Exposes real home ISP IPv6 address |
| **Automated Browser Flag** | `navigator.webdriver === true` | `-20` | Immediate bot/automation signal |
| **Proxy / Core Conflict** | Conflicting browser proxy configuration | `-15` | Risk of silent traffic fallback |
| **Web Worker Mismatch** | `window` timezone/locale differs from Dedicated Web Worker | `-15` | Common giveaway of JS fingerprint-spoofing extensions |
| **Browser Timezone Drift** | Browser `Intl` timezone mismatches exit IP country | `-12` | High-weight inconsistency signal on AI & payment logins |
| **Datacenter / VPS ASN** | Exit ISP matches known cloud/VPS ranges (AWS, GCP, DigitalOcean, Vultr, Hetzner, OVH, G-Core, etc.) | `-12` | Higher shared-IP reputation risk on Claude, ChatGPT, Stripe |
| **CDN / Edge Relay ASN** | Exit ISP matches Cloudflare / Fastly / CDN ranges | `-8` | Moderate shared-IP scrutiny |
| **AI Policy Restricted Region** | Exit IP country is outside supported Claude/ChatGPT regions (e.g. `CN`, `HK`, `MO`, `RU`, `BY`, `IR`, `KP`, `SY`, `CU`, `VE`, `AF`) | `-8` | Triggers instant region blocks or account flags |
| **Clock Skew** | Local clock deviates > 90 seconds from server UTC | `-8` | Session & TLS validation anomaly |
| **Minor Environment Signals** | Software WebGL renderer, Client Hints mismatch, or active Geolocation grant | `-5` | Secondary environment hygiene warning |

- **Status thresholds**:
  - Any DNS, WebRTC, or IPv6 leak → **`LEAK` (Red)**
  - No critical leak, score `< 88` → **`CAUTION` (Amber)**
  - No critical leak, score `>= 88` → **`CLEAN / SAFE` (Green)**

---

## 2. How to Verify Our 7 Minimal MV3 Permissions Yourself

Nulltrace requests **strictly 7 Manifest V3 permissions** and **0 host permissions** (no `<all_urls>`, no `tabs`, no `scripting`, no `cookies`, no `history`):

| Permission | Purpose | Can It Read Webpages? |
| :--- | :--- | :---: |
| `privacy` | Sets native `webRTCIPHandlingPolicy` (`disable_non_proxied_udp`) and network prediction settings | **No** |
| `proxy` | Reads active browser proxy mode for diagnostic display | **No** |
| `storage` | Saves local preferences & 7-day drift timeline encrypted with device-local Web Crypto AES-GCM 256-bit keys | **No** |
| `alarms` | Schedules optional 15-minute background exit-drift checks (Pro) | **No** |
| `declarativeNetRequest` | Applies bundled static tracker-blocking ruleset without inspecting page DOM or text | **No** |
| `browsingData` | Optional user-triggered browser DNS/cache cleanup during troubleshooting | **No** |
| `notifications` | Displays local desktop alerts when exit country/ISP drifts | **No** |

### Verify in 10 Seconds in Chrome / Edge
1. Open `chrome://extensions/` (or `edge://extensions/`).
2. Click **Details** on **Nulltrace**.
3. Check **Permissions** and **Site access**: you will see **zero site-access permissions** ("No site access needed" / no "Read and change all your data on all websites").

You can also inspect the packaged `manifest.json` directly from your browser's Extensions directory (`meocdhhiconlpjcbedkohiojogkjhiog` on Chrome, `gmidfccfjjkgfgopgjjiaalmmhehmfpa` on Edge).


---

## 3. Exact Chrome Privacy API Flags & Known Side-Effects

Nulltrace stays strictly within documented Chrome Manifest V3 capabilities and does **not** claim abilities that Chrome's API cannot perform:

1. **DNS Prefetch / Preconnect (`chrome.privacy.network.networkPredictionEnabled = false`)**
   - Stops Chrome from speculatively resolving domains before navigation.
   - **Honest scope:** Chrome's `privacy` API does **not** expose a switch for OS DNS or Secure DNS (DoH) routing. Core-level DNS leaks inside VPN/proxy tunnels must be fixed at the proxy/VPN layer, which is why Nulltrace provides clean anti-leak templates for Mihomo, Sing-box, Surge, Loon, Shadowrocket, and Xray.
2. **WebRTC Non-Proxied UDP Lock (`chrome.privacy.network.webRTCIPHandlingPolicy = "disable_non_proxied_udp"`)**
   - Prevents WebRTC UDP from bypassing rule-mode proxies via your physical NIC and exposing public `srflx` IP candidates.
   - **False-positive protection:** Modern Chrome obfuscates local host candidates as mDNS (`*.local`). Nulltrace distinguishes mDNS and `198.18.x.x` FakeIP TUN addresses from real public `srflx` leaks.
   - **TUN Mode Side-Effect & 1-Click Rollback:** On system-wide TUN VPNs, locking non-proxied UDP can interrupt WebRTC voice/video calls (such as Google Meet or Zoom). Nulltrace includes a **1-click rollback toggle** inside the hardening panel to restore Chrome's default policy immediately.

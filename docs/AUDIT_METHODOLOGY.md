# Nulltrace Privacy Audit Methodology (Zero-Log Architecture)

Nulltrace is built around a strict **zero-log, minimal-permission** architecture. Here is how each diagnostic works:

## 1. Real Authoritative DNS Leak Probe (90s Volatile RAM TTL)
- The client generates a random 18-character nonce subdomain (`<token>.dns.nulltrace.tokenbeez.com`).
- When the browser triggers resolution, our authoritative DNS responder records **only the upstream recursive resolver IP** (never your account or browsing history) in an in-memory map with a hard **90-second TTL**.
- The client queries `/api/dns-probe/<token>`, compares the resolver's country/ASN against your HTTP exit IP, and discards the token. Zero rows are ever written to disk.

## 2. WebRTC STUN ICE & FakeIP TUN Separation
- Nulltrace gathers local & server-reflexive ICE candidates using public STUN servers (`stun.l.google.com`, `stun.cloudflare.com`).
- Addresses inside `198.18.0.0/15` (RFC 2544 benchmark subnet) are explicitly tagged as **FakeIP / TUN virtual adapters** (Clash, Mihomo, Sing-box) rather than false-positive public leaks.
- When installed, the browser extension locks `chrome.privacy.network.webRTCIPHandlingPolicy` to `disable_non_proxied_udp`.

## 3. IPv6 Dual-Stack Bypass Detection
- Probes an IPv6-only endpoint to verify whether IPv6 traffic bypasses an IPv4-only VPN/proxy tunnel.

## 4. Domain Privacy / TLS ECH (Encrypted Client Hello)
- Races CORS-enabled Cloudflare trace endpoints (`cloudflare-ech.com`, `crypto.cloudflare.com`, `cloudflare.com`) to inspect `sni=encrypted` vs `sni=plaintext` and TLS protocol version (`TLSv1.3`).

## 5. AI / SaaS Exit IP Purity & Consistency
- Evaluates ASN classification (Residential/ISP vs. Datacenter/VPS vs. CDN), global AI policy region eligibility (Claude / ChatGPT), browser `Intl.DateTimeFormat` timezone vs. exit country alignment, and live reachability latency.

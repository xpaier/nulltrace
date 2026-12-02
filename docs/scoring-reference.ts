/**
 * Nulltrace Reference Scoring & False-Positive Filter Logic (MIT License)
 * Maintained by Tokenbeez — https://nulltrace.tokenbeez.com/
 *
 * This file documents the exact deterministic scoring rules and WebRTC host
 * filters used by Nulltrace (both the browser extension and /leak-test/).
 * Pull requests and issues challenging any deduction weight are welcome.
 */

export interface LeakAuditSignals {
  dnsStatus: 'safe' | 'leak' | 'unconfigured';
  webrtcStatus: 'safe' | 'protected' | 'leak';
  ipv6Status: 'safe' | 'leak';
  proxyWarning: boolean;
  exitIpError: boolean;
  timezoneMismatch: boolean;
  workerMismatch: boolean;
  clockSkewWarning: boolean;
  webdriverDetected: boolean;
  minorEnvironmentWarning: boolean;
  exitIpType: 'residential' | 'datacenter' | 'cdn' | 'unknown';
  policyRegionRestricted: boolean;
}

export interface ScoreResult {
  score: number;
  overallStatus: 'safe' | 'warning' | 'leak';
  deductions: Array<{ code: string; points: number }>;
}

/**
 * Distinguishes real public IPv4 leaks from standard browser mDNS (.local)
 * obfuscation, RFC 1918 LAN addresses, and RFC 2544 (198.18.0.0/15) FakeIP / TUN
 * virtual adapters that many legacy leak-test websites misreport as real leaks.
 */
export function isNonPublicOrVirtualCandidate(candidate: string): boolean {
  const ip = candidate.trim().toLowerCase();
  if (!ip || ip.endsWith('.local')) return true; // Chrome / Edge mDNS host obfuscation
  if (ip === '0.0.0.0' || ip === '127.0.0.1' || ip === '::1') return true;

  const parts = ip.split('.').map(Number);
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) {
    return false;
  }
  const [a, b] = parts;
  if (a === 10) return true; // RFC 1918
  if (a === 172 && b >= 16 && b <= 31) return true; // RFC 1918
  if (a === 192 && b === 168) return true; // RFC 1918
  if (a === 169 && b === 254) return true; // Link-local
  if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT / Tailscale / WireGuard
  if (a === 198 && (b === 18 || b === 19)) return true; // RFC 2544 FakeIP / TUN virtual gateway
  return false;
}

/**
 * Deterministic 100-point leak & consistency score.
 * Any critical leak (DNS, WebRTC public IP, or IPv6 bypass) always flags "leak"
 * regardless of numeric score. Without critical leaks: >= 88 is "safe", < 88 is "warning".
 */
export function calculatePrivacyScore(signals: LeakAuditSignals): ScoreResult {
  let score = 100;
  const deductions: Array<{ code: string; points: number }> = [];

  const deduct = (code: string, points: number) => {
    score -= points;
    deductions.push({ code, points });
  };

  if (signals.dnsStatus === 'leak') deduct('authoritative_dns_leak', 45);
  else if (signals.dnsStatus === 'unconfigured') deduct('dns_probe_unreachable', 10);

  if (signals.webrtcStatus === 'leak') deduct('webrtc_public_ip_leak', 25);
  if (signals.ipv6Status === 'leak') deduct('ipv6_dual_stack_bypass', 20);
  if (signals.proxyWarning) deduct('proxy_core_conflict', 15);
  if (signals.exitIpError) deduct('exit_ip_unreachable', 10);

  if (signals.timezoneMismatch) deduct('browser_timezone_drift', 12);
  if (signals.workerMismatch) deduct('web_worker_locale_mismatch', 15);
  if (signals.clockSkewWarning) deduct('clock_skew_over_90s', 8);
  if (signals.webdriverDetected) deduct('webdriver_automation_flag', 20);
  if (signals.minorEnvironmentWarning) deduct('minor_environment_signal', 5);

  if (signals.exitIpType === 'datacenter') deduct('datacenter_asn_exit', 12);
  else if (signals.exitIpType === 'cdn') deduct('cdn_relay_exit', 8);
  if (signals.policyRegionRestricted) deduct('policy_restricted_region', 8);

  score = Math.max(0, Math.min(100, score));

  const hasCriticalLeak =
    signals.dnsStatus === 'leak' ||
    signals.webrtcStatus === 'leak' ||
    signals.ipv6Status === 'leak';

  const overallStatus: ScoreResult['overallStatus'] = hasCriticalLeak
    ? 'leak'
    : score < 88
    ? 'warning'
    : 'safe';

  return { score, overallStatus, deductions };
}

// Cheap, cached device-tier detection used to gate animation quality on
// hardware that struggles with our effects. Computed once per session and
// cached at module scope so repeated calls from multiple components never
// re-run the check.

const LOW_POWER_CORE_THRESHOLD = 4;

let cachedLowPower: boolean | null = null;

// macOS/WebKit compositing (Safari, and Chrome on macOS to a lesser extent)
// is disproportionately expensive for continuous mix-blend-mode and
// backdrop-filter layers compared to Windows/Chromium+ANGLE, regardless of
// CPU core count or chip generation. A high-core-count MacBook still visibly
// stutters on effects that are silky smooth on a mid-range Windows laptop,
// so we treat macOS as its own low-power-tier signal, independent of the
// core-count check below.
const detectHeavyCompositingPlatform = (): boolean => {
  if (typeof navigator === 'undefined') return false;
  // userAgentData is the modern, spoof-resistant source where available.
  const uaDataPlatform = (navigator as Navigator & { userAgentData?: { platform?: string } })
    .userAgentData?.platform;
  if (uaDataPlatform) return uaDataPlatform.toLowerCase() === 'macos';
  const platform = navigator.platform || navigator.userAgent || '';
  return /mac/i.test(platform);
};

const detectLowPower = (): boolean => {
  if (typeof navigator === 'undefined') return false;
  if (detectHeavyCompositingPlatform()) return true;
  const cores = navigator.hardwareConcurrency;
  return typeof cores === 'number' && cores > 0 && cores <= LOW_POWER_CORE_THRESHOLD;
};

// Returns true when the current device looks like a low-power / low-core
// machine, OR a platform (macOS) where our blend-mode/backdrop-filter-heavy
// effects composite expensively, and should get reduced particle counts,
// blob counts, trail length, etc. Result is cached after the first call.
export const isLowPowerDevice = (): boolean => {
  if (cachedLowPower === null) {
    cachedLowPower = detectLowPower();
  }
  return cachedLowPower;
};

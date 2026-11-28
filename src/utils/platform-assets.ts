export const PLATFORM_LOGOS: Record<string, string> = {
  Codeforces: new URL('../assets/platforms/Codeforces.jpg', import.meta.url).href,
  AtCoder: new URL('../assets/platforms/AtCoder.jpg', import.meta.url).href,
  力扣: new URL('../assets/platforms/LeetCode.jpg', import.meta.url).href,
  洛谷: new URL('../assets/platforms/Luogu.jpg', import.meta.url).href,
  牛客: new URL('../assets/platforms/Nowcoder.jpg', import.meta.url).href,
  VJudge: new URL('../assets/platforms/VJudge.jpg', import.meta.url).href,
  HDU: new URL('../assets/platforms/hdu.jpg', import.meta.url).href,
  POJ: new URL('../assets/platforms/poj.jpg', import.meta.url).href,
  蓝桥云课: new URL('../assets/platforms/Lanqiao.jpg', import.meta.url).href,
  QOJ: new URL('../assets/platforms/qoj.jpg', import.meta.url).href,
  Other: new URL('../assets/platforms/Other.jpg', import.meta.url).href,
};

export const CONTEST_PLATFORMS = [
  'Codeforces',
  'AtCoder',
  '洛谷',
  '蓝桥云课',
  '力扣',
  '牛客',
] as const;

export type ContestPlatformName = (typeof CONTEST_PLATFORMS)[number];

export const PLATFORM_SOURCE_ALIASES: Record<string, string> = {
  LeetCode: '力扣',
  Luogu: '洛谷',
  Nowcoder: '牛客',
  Lanqiao: '蓝桥云课',
};

export const PLATFORM_SERIES_COLORS: Record<string, string> = {
  Codeforces: '#3b82f6',
  AtCoder: '#64748b',
  力扣: '#f59e0b',
  洛谷: '#22c55e',
  牛客: '#14b8a6',
  VJudge: '#f97316',
  HDU: '#ef4444',
  POJ: '#94a3b8',
  蓝桥云课: '#06b6d4',
  QOJ: '#ec4899',
};

export function getPlatformLogo(platform: string | undefined): string | undefined {
  return platform ? PLATFORM_LOGOS[resolvePlatformName(platform)] : undefined;
}

export function resolvePlatformName(platform: string): string {
  return PLATFORM_SOURCE_ALIASES[platform] ?? platform;
}

export function getPlatformImage(platform: string): string {
  return PLATFORM_LOGOS[resolvePlatformName(platform)] ?? PLATFORM_LOGOS.Other;
}

export function getPlatformSeriesColor(platform: string): string {
  return PLATFORM_SERIES_COLORS[resolvePlatformName(platform)] ?? 'var(--color-primary)';
}

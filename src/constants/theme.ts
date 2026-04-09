export const COLORS = {
  background: '#0A0E1A',
  surface: '#141929',
  primary: '#4F8EF7',
  accent: '#FFD700',
  text: '#FFFFFF',
  textSecondary: '#8892A6',
  combo: '#FF6B35',
  share: '#4F8EF7',
  shimmer: 'rgba(255, 255, 255, 0.25)',
} as const;

export const SPRINGS = {
  bouncy: { damping: 8, stiffness: 150 },
  gentle: { damping: 15, stiffness: 100 },
  snappy: { damping: 12, stiffness: 200 },
} as const;

export const TIMING = {
  scoreCount: 1500,
  comboEntryDelay: 200,
  rankDelay: 400,
  shimmerLoop: 1500,
  shareEntryDelay: 600,
  flamePulse: 800,
} as const;

export const TYPOGRAPHY = {
  score: {
    fontSize: 72,
    fontWeight: '800' as const,
  },
  label: {
    fontSize: 16,
    fontWeight: '600' as const,
  },
  combo: {
    fontSize: 22,
    fontWeight: '700' as const,
  },
  rank: {
    fontSize: 20,
    fontWeight: '600' as const,
  },
  button: {
    fontSize: 17,
    fontWeight: '700' as const,
  },
} as const;

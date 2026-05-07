export const colors = {
  base: '#0f0f0f',
  elevated: '#161616',
  chip: '#1f1f1f',
  border: '#2a2a2a',
  divider: 'rgba(255,255,255,0.06)',
  textPrimary: '#ffffff',
  textSecondary: '#888888',
  textTertiary: '#4a4a4a',
  gold: '#d1b17a',
  success: '#4ade80',
  info: '#3b82f6',
  gradientTop: '#0f0f0f',
  gradientBottom: '#0f0f0f',
  glow: 'rgba(255,255,255,0.04)',
} as const;

export const typography = {
  title: { fontSize: 30, fontFamily: 'sans-serif', fontWeight: '300' as const },
  section: {
    fontSize: 10,
    fontFamily: 'monospace',
    letterSpacing: 2,
    textTransform: 'uppercase' as const,
  },
  body: { fontSize: 14, fontFamily: 'sans-serif', fontWeight: '400' as const },
  button: {
    fontSize: 11,
    fontFamily: 'monospace',
    fontWeight: '500' as const,
    letterSpacing: 0.8,
    textTransform: 'uppercase' as const,
  },
  numeric: { fontFamily: 'monospace', letterSpacing: -0.2 },
} as const;

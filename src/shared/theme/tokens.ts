import type { ThemeMode } from '@domain/settings';

export type ThemeColors = {
  background: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  primary: string;
  onPrimary: string;
  textPrimary: string;
  textSecondary: string;
  destructive: string;
  onDestructive: string;
  success: string;
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  full: 999,
} as const;

export const typography = {
  title: { fontSize: 24, fontWeight: '700' as const, lineHeight: 32 },
  heading: { fontSize: 18, fontWeight: '600' as const, lineHeight: 24 },
  cardTitle: { fontSize: 16, fontWeight: '600' as const, lineHeight: 22 },
  body: { fontSize: 14, fontWeight: '400' as const, lineHeight: 21 },
  caption: { fontSize: 12, fontWeight: '500' as const, lineHeight: 16 },
  timer: {
    fontSize: 48,
    fontWeight: '700' as const,
    lineHeight: 56,
    fontVariant: ['tabular-nums' as const],
  },
};

export type Theme = {
  mode: ThemeMode;
  colors: ThemeColors;
  spacing: typeof spacing;
  radii: typeof radii;
  typography: typeof typography;
};
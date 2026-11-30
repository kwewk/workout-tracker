import { radii, spacing, typography, type Theme } from './tokens';

export const lightTheme: Theme = {
  mode: 'light',
  colors: {
    background: '#F8FAFC',
    surface: '#FFFFFF',
    surfaceElevated: '#F1F5F9',
    border: '#E2E8F0',
    primary: '#059669',
    onPrimary: '#FFFFFF',
    textPrimary: '#0F172A',
    textSecondary: '#64748B',
    destructive: '#DC2626',
    onDestructive: '#FFFFFF',
    success: '#16A34A',
  },
  spacing,
  radii,
  typography,
};
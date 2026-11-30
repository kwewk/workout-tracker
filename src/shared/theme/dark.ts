import { radii, spacing, typography, type Theme } from './tokens';

export const darkTheme: Theme = {
  mode: 'dark',
  colors: {
    background: '#121418',
    surface: '#1C1F26',
    surfaceElevated: '#252A34',
    border: '#2C323D',
    primary: '#B4F000',
    onPrimary: '#0F1115',
    textPrimary: '#F8FAFC',
    textSecondary: '#94A3B8',
    destructive: '#EF4444',
    onDestructive: '#FFFFFF',
    success: '#22C55E',
  },
  spacing,
  radii,
  typography,
};
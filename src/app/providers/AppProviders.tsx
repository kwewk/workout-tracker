import React, { useMemo } from 'react';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from '@shared/theme/ThemeProvider';

type AppProvidersProps = {
  children: React.ReactNode;
};

function ThemedNavigationContainer({ children }: AppProvidersProps) {
  const { theme, mode } = useTheme();

  const navigationTheme = useMemo(() => {
    const base = mode === 'dark' ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        background: theme.colors.background,
        card: theme.colors.surface,
        text: theme.colors.textPrimary,
        border: theme.colors.border,
        primary: theme.colors.primary,
      },
    };
  }, [mode, theme]);

  return (
    <NavigationContainer theme={navigationTheme}>
      {children}
    </NavigationContainer>
  );
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <ThemedNavigationContainer>{children}</ThemedNavigationContainer>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
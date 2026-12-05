import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useTheme } from '@shared/theme/ThemeProvider';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'destructive';

type ButtonProps = {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Button({
                         title,
                         onPress,
                         variant = 'primary',
                         disabled = false,
                         style,
                       }: ButtonProps) {
  const { theme } = useTheme();

  const backgroundColor = (() => {
    if (disabled) {
      return theme.colors.surfaceElevated;
    }
    switch (variant) {
      case 'primary':
        return theme.colors.primary;
      case 'secondary':
        return theme.colors.surfaceElevated;
      case 'outline':
        return 'transparent';
      case 'destructive':
        return theme.colors.destructive;
    }
  })();

  const textColor = (() => {
    if (disabled) {
      return theme.colors.textSecondary;
    }
    switch (variant) {
      case 'primary':
        return theme.colors.onPrimary;
      case 'secondary':
      case 'outline':
        return theme.colors.textPrimary;
      case 'destructive':
        return theme.colors.onDestructive;
    }
  })();

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor,
          borderRadius: theme.radii.md,
          borderWidth: variant === 'outline' ? 1 : 0,
          borderColor: theme.colors.border,
          opacity: disabled ? 0.5 : pressed ? 0.85 : 1,
        },
        style,
      ]}
    >
      <Text style={[styles.label, { color: textColor }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
  },
});
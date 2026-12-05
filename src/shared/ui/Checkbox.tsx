import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@shared/theme/ThemeProvider';

type CheckboxProps = {
  checked: boolean;
};

export function Checkbox({ checked }: CheckboxProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.box,
        {
          borderRadius: theme.radii.sm,
          borderColor: checked ? theme.colors.primary : theme.colors.border,
          backgroundColor: checked ? theme.colors.primary : 'transparent',
        },
      ]}
    >
      {checked ? (
        <Text style={[styles.check, { color: theme.colors.onPrimary }]}>✓</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: 24,
    height: 24,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  check: {
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 16,
  },
});
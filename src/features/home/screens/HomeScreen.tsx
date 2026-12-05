import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ThemeToggle } from '@features/settings/components/ThemeToggle';
import { useTheme } from '@shared/theme/ThemeProvider';
import { Button } from '@shared/ui/Button';
import { Card } from '@shared/ui/Card';
import { Screen } from '@shared/ui/Screen';

export function HomeScreen() {
  const { theme } = useTheme();

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { padding: theme.spacing.md, gap: theme.spacing.lg },
        ]}
      >
        <View style={styles.header}>
          <View style={styles.greeting}>
            <Text
              style={[
                theme.typography.title,
                { color: theme.colors.textPrimary },
              ]}
            >
              Welcome back!
            </Text>
            <Text
              style={[
                theme.typography.body,
                { color: theme.colors.textSecondary },
              ]}
            >
              Ready for your next workout?
            </Text>
          </View>
          <ThemeToggle />
        </View>

        <View style={{ gap: theme.spacing.sm }}>
          <Text
            style={[
              theme.typography.heading,
              { color: theme.colors.textPrimary },
            ]}
          >
            Exercise Categories
          </Text>
          <Card>
            <Text
              style={[
                theme.typography.body,
                { color: theme.colors.textSecondary },
              ]}
            >
              Categories will appear here
            </Text>
          </Card>
        </View>

        <View style={{ gap: theme.spacing.sm }}>
          <Text
            style={[
              theme.typography.heading,
              { color: theme.colors.textPrimary },
            ]}
          >
            Workout Programs
          </Text>
          <Card>
            <Text
              style={[
                theme.typography.body,
                { color: theme.colors.textSecondary },
              ]}
            >
              No workout programs yet
            </Text>
          </Card>
        </View>
      </ScrollView>

      <View
        style={[
          styles.footer,
          {
            padding: theme.spacing.md,
            borderTopColor: theme.colors.border,
          },
        ]}
      >
        <Button title="+ New Program" onPress={() => {}} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  greeting: {
    flex: 1,
    gap: 2,
  },
  footer: {
    borderTopWidth: 1,
  },
});
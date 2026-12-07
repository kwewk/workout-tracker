import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ROUTES } from '@app/navigation/routes';
import type { RootStackParamList } from '@app/navigation/types';
import { catalogRepository } from '@data/repositories/catalogRepository';
import { useTheme } from '@shared/theme/ThemeProvider';
import { Card } from '@shared/ui/Card';
import { Screen } from '@shared/ui/Screen';

type Props = NativeStackScreenProps<
  RootStackParamList,
  typeof ROUTES.EXERCISE_DETAILS
>;

export function ExerciseDetailsScreen({ route }: Props) {
  const { theme } = useTheme();
  const exercise = catalogRepository.getExerciseById(route.params.exerciseId);

  if (!exercise) {
    return (
      <Screen edges={['left', 'right', 'bottom']} style={styles.centered}>
        <Text
          style={[
            theme.typography.body,
            { color: theme.colors.textSecondary },
          ]}
        >
          Exercise not found
        </Text>
      </Screen>
    );
  }

  const category = catalogRepository.getCategoryById(exercise.categoryId);

  return (
    <Screen edges={['left', 'right', 'bottom']}>
      <ScrollView
        contentContainerStyle={{
          padding: theme.spacing.md,
          gap: theme.spacing.md,
        }}
      >
        <View style={styles.header}>
          {category ? (
            <Text
              style={[
                theme.typography.caption,
                { color: theme.colors.primary, textTransform: 'uppercase' },
              ]}
            >
              {category.name}
            </Text>
          ) : null}
          <Text
            style={[
              theme.typography.title,
              { color: theme.colors.textPrimary },
            ]}
          >
            {exercise.name}
          </Text>
        </View>

        <Card style={styles.section}>
          <Text
            style={[
              theme.typography.heading,
              { color: theme.colors.textPrimary },
            ]}
          >
            Technique
          </Text>
          <Text
            style={[
              theme.typography.body,
              { color: theme.colors.textSecondary },
            ]}
          >
            {exercise.description}
          </Text>
        </Card>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    gap: 4,
  },
  section: {
    gap: 8,
  },
});
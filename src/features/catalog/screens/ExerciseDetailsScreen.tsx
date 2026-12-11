import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ROUTES } from '@app/navigation/routes';
import type { RootStackParamList } from '@app/navigation/types';
import { catalogRepository } from '@data/repositories/catalogRepository';
import { EXERCISE_IMAGES } from '@shared/assets/assets';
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
  const imageSource = EXERCISE_IMAGES[exercise.imageKey];

  return (
    <Screen edges={['left', 'right', 'bottom']}>
      <ScrollView
        contentContainerStyle={{
          padding: theme.spacing.md,
          gap: theme.spacing.md,
        }}
      >
        {imageSource ? (
          <Image
            source={imageSource}
            style={[styles.heroImage, { borderRadius: theme.radii.lg }]}
            resizeMode="cover"
          />
        ) : null}

        <View style={styles.header}>
          {category ? (
            <Text
              style={[
                theme.typography.caption,
                styles.categoryLabel,
                { color: theme.colors.primary },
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
  heroImage: {
    width: '100%',
    height: 220,
  },
  header: {
    gap: 4,
  },
  categoryLabel: {
    textTransform: 'uppercase',
  },
  section: {
    gap: 8,
  },
});
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ROUTES } from '@app/navigation/routes';
import type { RootStackParamList } from '@app/navigation/types';
import { catalogRepository } from '@data/repositories/catalogRepository';
import { useWorkoutStore } from '@features/workout/store/workoutStore';
import { useTheme } from '@shared/theme/ThemeProvider';
import { Button } from '@shared/ui/Button';
import { Card } from '@shared/ui/Card';
import { Screen } from '@shared/ui/Screen';

type Props = NativeStackScreenProps<
  RootStackParamList,
  typeof ROUTES.WORKOUT_FINISHED
>;

export function WorkoutFinishedScreen({ route, navigation }: Props) {
  const { theme } = useTheme();
  const { programName, completedCount, skippedCount } = route.params;
  const session = useWorkoutStore(state => state.session);
  const clearSession = useWorkoutStore(state => state.clearSession);

  const handleDone = async () => {
    await clearSession();
    navigation.popToTop();
  };

  return (
    <Screen edges={['left', 'right', 'bottom']}>
      <ScrollView
        contentContainerStyle={{
          padding: theme.spacing.md,
          gap: theme.spacing.md,
        }}
      >
        <View style={styles.header}>
          <Text
            style={[
              theme.typography.title,
              { color: theme.colors.textPrimary },
            ]}
          >
            Workout Complete!
          </Text>
          <Text
            style={[
              theme.typography.body,
              { color: theme.colors.textSecondary },
            ]}
          >
            {programName} · {completedCount} completed, {skippedCount} skipped
          </Text>
        </View>

        {session ? (
          <View style={{ gap: theme.spacing.sm }}>
            {session.exercises.map(item => {
              const exercise = catalogRepository.getExerciseById(
                item.exerciseId,
              );
              const state = session.exerciseStates[item.id];
              const statusLabel =
                state === 'completed'
                  ? 'Completed'
                  : state === 'skipped'
                    ? 'Skipped'
                    : 'Not finished';

              return (
                <Card key={item.id} style={styles.itemRow}>
                  <Text
                    style={[
                      theme.typography.cardTitle,
                      styles.itemTitle,
                      { color: theme.colors.textPrimary },
                    ]}
                  >
                    {exercise?.name ?? item.exerciseId}
                  </Text>
                  <Text
                    style={[
                      theme.typography.caption,
                      {
                        color:
                          state === 'completed'
                            ? theme.colors.primary
                            : theme.colors.textSecondary,
                      },
                    ]}
                  >
                    {statusLabel}
                  </Text>
                </Card>
              );
            })}
          </View>
        ) : null}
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
        <Button title="Done" onPress={handleDone} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: 4,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  itemTitle: {
    flex: 1,
  },
  footer: {
    borderTopWidth: 1,
  },
});
import React from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ROUTES } from '@app/navigation/routes';
import type { RootStackParamList } from '@app/navigation/types';
import { catalogRepository } from '@data/repositories/catalogRepository';
import { useProgramsStore } from '@features/programs/store/programsStore';
import { useWorkoutStore } from '@features/workout/store/workoutStore';
import { useTheme } from '@shared/theme/ThemeProvider';
import { Button } from '@shared/ui/Button';
import { Card } from '@shared/ui/Card';
import { Screen } from '@shared/ui/Screen';

type Props = NativeStackScreenProps<RootStackParamList, typeof ROUTES.PROGRAM>;

export function ProgramScreen({ route, navigation }: Props) {
  const { theme } = useTheme();
  const program = useProgramsStore(state =>
    state.programs.find(p => p.id === route.params.programId),
  );
  const deleteProgram = useProgramsStore(state => state.deleteProgram);
  const startWorkout = useWorkoutStore(state => state.startWorkout);

  if (!program) {
    return (
      <Screen edges={['left', 'right', 'bottom']} style={styles.centered}>
        <Text
          style={[
            theme.typography.body,
            { color: theme.colors.textSecondary },
          ]}
        >
          Program not found
        </Text>
      </Screen>
    );
  }

  const handleStart = async () => {
    await startWorkout(program);
    navigation.navigate(ROUTES.WORKOUT_EXERCISE);
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete program',
      `Are you sure you want to delete "${program.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteProgram(program.id);
            navigation.goBack();
          },
        },
      ],
    );
  };

  return (
    <Screen edges={['left', 'right', 'bottom']}>
      <FlatList
        data={program.exercises}
        keyExtractor={item => item.id}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text
              style={[
                theme.typography.title,
                { color: theme.colors.textPrimary },
              ]}
            >
              {program.name}
            </Text>
            <Text
              style={[
                theme.typography.body,
                { color: theme.colors.textSecondary },
              ]}
            >
              {program.exercises.length} exercises
            </Text>
          </View>
        }
        renderItem={({ item, index }) => {
          const exercise = catalogRepository.getExerciseById(item.exerciseId);
          return (
            <Card style={styles.exerciseCard}>
              <Text
                style={[
                  theme.typography.cardTitle,
                  { color: theme.colors.textPrimary },
                ]}
              >
                {index + 1}. {exercise?.name ?? item.exerciseId}
              </Text>
              <Text
                style={[
                  theme.typography.caption,
                  { color: theme.colors.textSecondary },
                ]}
              >
                {item.config.sets} sets × {item.config.reps} reps · Rest{' '}
                {item.config.restDurationSec}s
              </Text>
            </Card>
          );
        }}
        contentContainerStyle={{
          padding: theme.spacing.md,
          gap: theme.spacing.sm,
        }}
      />

      <View
        style={[
          styles.footer,
          {
            padding: theme.spacing.md,
            gap: theme.spacing.sm,
            borderTopColor: theme.colors.border,
          },
        ]}
      >
        <Button
          title="Start Workout"
          onPress={handleStart}
          disabled={program.exercises.length === 0}
        />
        <View style={styles.actionsRow}>
          <Button
            title="Edit"
            variant="secondary"
            onPress={() =>
              navigation.navigate(ROUTES.PROGRAM_EDIT, {
                programId: program.id,
              })
            }
            style={styles.actionButton}
          />
          <Button
            title="Delete"
            variant="destructive"
            onPress={handleDelete}
            style={styles.actionButton}
          />
        </View>
      </View>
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
    marginBottom: 8,
  },
  exerciseCard: {
    gap: 4,
  },
  footer: {
    borderTopWidth: 1,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
  },
});
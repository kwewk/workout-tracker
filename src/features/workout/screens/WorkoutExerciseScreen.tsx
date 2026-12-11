import React, { useEffect, useState } from 'react';
import {
  Alert,
  AppState,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ROUTES } from '@app/navigation/routes';
import type { RootStackParamList } from '@app/navigation/types';
import { catalogRepository } from '@data/repositories/catalogRepository';
import { useWorkoutStore } from '@features/workout/store/workoutStore';
import { useTheme } from '@shared/theme/ThemeProvider';
import { Button } from '@shared/ui/Button';
import { Card } from '@shared/ui/Card';
import { Checkbox } from '@shared/ui/Checkbox';
import { Screen } from '@shared/ui/Screen';

type Props = NativeStackScreenProps<
  RootStackParamList,
  typeof ROUTES.WORKOUT_EXERCISE
>;

function getRemainingSeconds(restEndsAtMs: number | null): number {
  if (!restEndsAtMs) {
    return 0;
  }
  return Math.max(0, Math.ceil((restEndsAtMs - Date.now()) / 1000));
}

export function WorkoutExerciseScreen({ navigation }: Props) {
  const { theme } = useTheme();
  const session = useWorkoutStore(state => state.session);
  const completeSet = useWorkoutStore(state => state.completeSet);
  const finishRest = useWorkoutStore(state => state.finishRest);
  const skipExercise = useWorkoutStore(state => state.skipExercise);
  const finishWorkout = useWorkoutStore(state => state.finishWorkout);

  const [secondsLeft, setSecondsLeft] = useState(() =>
    getRemainingSeconds(session?.restEndsAtMs ?? null),
  );

  useEffect(() => {
    if (!session) {
      navigation.replace(ROUTES.HOME);
      return;
    }
    if (session.status === 'completed') {
      const completedCount = session.exercises.filter(
        e => session.exerciseStates[e.id] === 'completed',
      ).length;
      const skippedCount = session.exercises.filter(
        e => session.exerciseStates[e.id] === 'skipped',
      ).length;

      navigation.replace(ROUTES.WORKOUT_FINISHED, {
        programName: session.programName,
        completedCount,
        skippedCount,
      });
    }
  }, [session, navigation]);

  useEffect(() => {
    if (!session || session.status !== 'resting' || !session.restEndsAtMs) {
      setSecondsLeft(0);
      return;
    }

    const syncTimer = () => {
      const left = getRemainingSeconds(session.restEndsAtMs);
      setSecondsLeft(left);
      if (left <= 0) {
        finishRest(true);
      }
    };

    syncTimer();
    const interval = setInterval(syncTimer, 500);
    const sub = AppState.addEventListener('change', state => {
      if (state === 'active') {
        syncTimer();
      }
    });

    return () => {
      clearInterval(interval);
      sub.remove();
    };
  }, [session, finishRest]);

  if (!session || session.status === 'completed') {
    return null;
  }

  const currentItem = session.exercises[session.currentExerciseIndex];
  if (!currentItem) {
    return null;
  }

  const exercise = catalogRepository.getExerciseById(currentItem.exerciseId);
  const isResting = session.status === 'resting';

  const handleFinishEarly = () => {
    Alert.alert('Finish workout', 'End the current workout session now?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Finish', onPress: () => finishWorkout() },
    ]);
  };

  return (
    <Screen edges={['left', 'right', 'bottom']}>
      <ScrollView
        contentContainerStyle={{
          padding: theme.spacing.md,
          gap: theme.spacing.md,
        }}
      >
        <View style={styles.topMeta}>
          <Text
            style={[
              theme.typography.caption,
              { color: theme.colors.primary, textTransform: 'uppercase' },
            ]}
          >
            {session.programName} · Exercise {session.currentExerciseIndex + 1}{' '}
            of {session.exercises.length}
          </Text>
          <Text
            style={[
              theme.typography.title,
              { color: theme.colors.textPrimary },
            ]}
          >
            {exercise?.name ?? currentItem.exerciseId}
          </Text>
          <Text
            style={[
              theme.typography.body,
              { color: theme.colors.textSecondary },
            ]}
          >
            Target: {currentItem.config.sets} sets × {currentItem.config.reps}{' '}
            reps · Rest {currentItem.config.restDurationSec}s
          </Text>
        </View>

        {isResting ? (
          <Card
            style={[
              styles.restCard,
              { borderColor: theme.colors.primary, borderWidth: 1 },
            ]}
          >
            <Text
              style={[
                theme.typography.caption,
                { color: theme.colors.primary, textTransform: 'uppercase' },
              ]}
            >
              Rest Timer
            </Text>
            <Text
              style={[
                theme.typography.timer,
                { color: theme.colors.textPrimary },
              ]}
            >
              {secondsLeft}s
            </Text>
            <Button
              title="Skip Rest"
              variant="secondary"
              onPress={() => finishRest(false)}
            />
          </Card>
        ) : null}

        <Card style={{ gap: theme.spacing.sm }}>
          <Text
            style={[
              theme.typography.heading,
              { color: theme.colors.textPrimary },
            ]}
          >
            Sets ({session.completedSets}/{currentItem.config.sets})
          </Text>

          {Array.from({ length: currentItem.config.sets }).map((_, idx) => {
            const isDone = idx < session.completedSets;
            const isNext = idx === session.completedSets && !isResting;

            return (
              <Pressable
                key={idx}
                disabled={!isNext}
                onPress={() => {
                  if (isNext) {
                    completeSet();
                  }
                }}
                style={({ pressed }) => [
                  styles.setRow,
                  { opacity: pressed ? 0.7 : 1 },
                ]}
              >
                <Checkbox checked={isDone} />
                <Text
                  style={[
                    theme.typography.body,
                    {
                      color: isDone
                        ? theme.colors.textSecondary
                        : theme.colors.textPrimary,
                      textDecorationLine: isDone ? 'line-through' : 'none',
                    },
                  ]}
                >
                  Set {idx + 1} — {currentItem.config.reps} reps
                </Text>
              </Pressable>
            );
          })}
        </Card>

        {exercise?.description ? (
          <Card style={{ gap: 6 }}>
            <Text
              style={[
                theme.typography.cardTitle,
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
        ) : null}
      </ScrollView>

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
          title={
            isResting
              ? `Resting (${secondsLeft}s)...`
              : `Complete Set ${session.completedSets + 1}`
          }
          onPress={() => completeSet()}
          disabled={isResting}
        />
        <View style={styles.secondaryActions}>
          <Button
            title="Skip Exercise"
            variant="secondary"
            onPress={() => skipExercise()}
            style={styles.halfButton}
          />
          <Button
            title="Finish Workout"
            variant="destructive"
            onPress={handleFinishEarly}
            style={styles.halfButton}
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topMeta: {
    gap: 4,
  },
  restCard: {
    alignItems: 'center',
    gap: 10,
  },
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 4,
  },
  footer: {
    borderTopWidth: 1,
  },
  secondaryActions: {
    flexDirection: 'row',
    gap: 12,
  },
  halfButton: {
    flex: 1,
  },
});
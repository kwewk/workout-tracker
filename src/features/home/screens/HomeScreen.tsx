import React, { useEffect } from 'react';
import {
  Image,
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
import { useProgramsStore } from '@features/programs/store/programsStore';
import { ThemeToggle } from '@features/settings/components/ThemeToggle';
import { useWorkoutStore } from '@features/workout/store/workoutStore';
import { CATEGORY_IMAGES } from '@shared/assets/assets';
import { useTheme } from '@shared/theme/ThemeProvider';
import { Button } from '@shared/ui/Button';
import { Card } from '@shared/ui/Card';
import { Screen } from '@shared/ui/Screen';

type Props = NativeStackScreenProps<RootStackParamList, typeof ROUTES.HOME>;

export function HomeScreen({ navigation }: Props) {
  const { theme } = useTheme();
  const categories = catalogRepository.getCategories();
  const programs = useProgramsStore(state => state.programs);
  const loadPrograms = useProgramsStore(state => state.loadPrograms);
  const session = useWorkoutStore(state => state.session);
  const loadSession = useWorkoutStore(state => state.loadSession);

  useEffect(() => {
    loadPrograms();
    loadSession();
  }, [loadPrograms, loadSession]);

  const handleResume = () => {
    if (!session) {
      return;
    }
    if (session.status === 'completed') {
      const completedCount = session.exercises.filter(
        e => session.exerciseStates[e.id] === 'completed',
      ).length;
      const skippedCount = session.exercises.filter(
        e => session.exerciseStates[e.id] === 'skipped',
      ).length;

      navigation.navigate(ROUTES.WORKOUT_FINISHED, {
        programName: session.programName,
        completedCount,
        skippedCount,
      });
    } else {
      navigation.navigate(ROUTES.WORKOUT_EXERCISE);
    }
  };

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

        {session ? (
          <Card
            style={[
              styles.resumeCard,
              { borderColor: theme.colors.primary },
            ]}
          >
            <View style={styles.resumeHeader}>
              <Text
                style={[
                  theme.typography.caption,
                  styles.resumeLabel,
                  { color: theme.colors.primary },
                ]}
              >
                Workout in Progress
              </Text>
              <Text
                style={[
                  theme.typography.cardTitle,
                  { color: theme.colors.textPrimary },
                ]}
              >
                {session.programName}
              </Text>
            </View>
            <Button title="Resume Workout" onPress={handleResume} />
          </Card>
        ) : null}

        <View style={{ gap: theme.spacing.sm }}>
          <Text
            style={[
              theme.typography.heading,
              { color: theme.colors.textPrimary },
            ]}
          >
            Exercise Categories
          </Text>
          <View style={styles.grid}>
            {categories.map(category => {
              const count = catalogRepository.getExercisesByCategory(
                category.id,
              ).length;
              const imageSource = CATEGORY_IMAGES[category.imageKey];

              return (
                <Pressable
                  key={category.id}
                  onPress={() =>
                    navigation.navigate(ROUTES.CATEGORY, {
                      categoryId: category.id,
                      categoryName: category.name,
                    })
                  }
                  style={({ pressed }) => [
                    styles.gridItem,
                    { opacity: pressed ? 0.8 : 1 },
                  ]}
                >
                  <Card style={styles.categoryCard}>
                    {imageSource ? (
                      <Image
                        source={imageSource}
                        style={[
                          styles.categoryImage,
                          { borderRadius: theme.radii.md },
                        ]}
                        resizeMode="cover"
                      />
                    ) : null}
                    <View style={styles.categoryInfo}>
                      <Text
                        style={[
                          theme.typography.cardTitle,
                          { color: theme.colors.textPrimary },
                        ]}
                      >
                        {category.name}
                      </Text>
                      <Text
                        style={[
                          theme.typography.caption,
                          { color: theme.colors.textSecondary },
                        ]}
                      >
                        {count} exercises
                      </Text>
                    </View>
                  </Card>
                </Pressable>
              );
            })}
          </View>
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

          {programs.length === 0 ? (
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
          ) : (
            programs.map(program => (
              <Pressable
                key={program.id}
                onPress={() =>
                  navigation.navigate(ROUTES.PROGRAM, { programId: program.id })
                }
                style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
              >
                <Card style={styles.programCard}>
                  <Text
                    style={[
                      theme.typography.cardTitle,
                      { color: theme.colors.textPrimary },
                    ]}
                  >
                    {program.name}
                  </Text>
                  <Text
                    style={[
                      theme.typography.caption,
                      { color: theme.colors.textSecondary },
                    ]}
                  >
                    {program.exercises.length} exercises
                  </Text>
                </Card>
              </Pressable>
            ))
          )}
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
        <Button
          title="+ New Program"
          onPress={() => navigation.navigate(ROUTES.PROGRAM_EDIT, {})}
        />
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
  resumeCard: {
    gap: 12,
    borderWidth: 1,
  },
  resumeHeader: {
    gap: 2,
  },
  resumeLabel: {
    textTransform: 'uppercase',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gridItem: {
    width: '48%',
  },
  categoryCard: {
    padding: 0,
    overflow: 'hidden',
  },
  categoryImage: {
    width: '100%',
    height: 100,
  },
  categoryInfo: {
    padding: 12,
    gap: 2,
  },
  programCard: {
    gap: 4,
  },
  footer: {
    borderTopWidth: 1,
  },
});
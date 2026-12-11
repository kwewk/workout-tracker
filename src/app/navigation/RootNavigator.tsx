import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CategoryScreen } from '@features/catalog/screens/CategoryScreen';
import { ExerciseDetailsScreen } from '@features/catalog/screens/ExerciseDetailsScreen';
import { HomeScreen } from '@features/home/screens/HomeScreen';
import { ProgramEditScreen } from '@features/programs/screens/ProgramEditScreen';
import { ProgramScreen } from '@features/programs/screens/ProgramScreen';
import { WorkoutExerciseScreen } from '@features/workout/screens/WorkoutExerciseScreen';
import { WorkoutFinishedScreen } from '@features/workout/screens/WorkoutFinishedScreen';
import { useTheme } from '@shared/theme/ThemeProvider';
import { ROUTES } from './routes';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { theme } = useTheme();

  return (
    <Stack.Navigator
      initialRouteName={ROUTES.HOME}
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.background },
        headerTintColor: theme.colors.textPrimary,
        headerShadowVisible: false,
        contentStyle: { backgroundColor: theme.colors.background },
      }}
    >
      <Stack.Screen
        name={ROUTES.HOME}
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ROUTES.CATEGORY}
        component={CategoryScreen}
        options={({ route }) => ({ title: route.params.categoryName })}
      />
      <Stack.Screen
        name={ROUTES.EXERCISE_DETAILS}
        component={ExerciseDetailsScreen}
        options={{ title: 'Exercise' }}
      />
      <Stack.Screen
        name={ROUTES.PROGRAM}
        component={ProgramScreen}
        options={{ title: 'Program' }}
      />
      <Stack.Screen
        name={ROUTES.PROGRAM_EDIT}
        component={ProgramEditScreen}
        options={({ route }) => ({
          title: route.params?.programId ? 'Edit Program' : 'New Program',
        })}
      />
      <Stack.Screen
        name={ROUTES.WORKOUT_EXERCISE}
        component={WorkoutExerciseScreen}
        options={{ title: 'Active Workout' }}
      />
      <Stack.Screen
        name={ROUTES.WORKOUT_FINISHED}
        component={WorkoutFinishedScreen}
        options={{ title: 'Summary', headerBackVisible: false }}
      />
    </Stack.Navigator>
  );
}
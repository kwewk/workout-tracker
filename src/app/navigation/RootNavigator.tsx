import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CategoryScreen } from '@features/catalog/screens/CategoryScreen';
import { ExerciseDetailsScreen } from '@features/catalog/screens/ExerciseDetailsScreen';
import { HomeScreen } from '@features/home/screens/HomeScreen';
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
    </Stack.Navigator>
  );
}
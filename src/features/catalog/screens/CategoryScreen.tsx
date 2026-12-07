import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ROUTES } from '@app/navigation/routes';
import type { RootStackParamList } from '@app/navigation/types';
import { catalogRepository } from '@data/repositories/catalogRepository';
import type { Exercise } from '@domain/exercise';
import { useTheme } from '@shared/theme/ThemeProvider';
import { Card } from '@shared/ui/Card';
import { Screen } from '@shared/ui/Screen';

type Props = NativeStackScreenProps<RootStackParamList, typeof ROUTES.CATEGORY>;

export function CategoryScreen({ route, navigation }: Props) {
  const { theme } = useTheme();
  const exercises = catalogRepository.getExercisesByCategory(
    route.params.categoryId,
  );

  const renderItem = ({ item }: { item: Exercise }) => (
    <Pressable
      onPress={() =>
        navigation.navigate(ROUTES.EXERCISE_DETAILS, { exerciseId: item.id })
      }
      style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
    >
      <Card style={styles.card}>
        <View style={styles.cardContent}>
          <Text
            style={[
              theme.typography.cardTitle,
              { color: theme.colors.textPrimary },
            ]}
          >
            {item.name}
          </Text>
          <Text
            numberOfLines={2}
            style={[
              theme.typography.body,
              { color: theme.colors.textSecondary },
            ]}
          >
            {item.description}
          </Text>
        </View>
      </Card>
    </Pressable>
  );

  return (
    <Screen edges={['left', 'right', 'bottom']}>
      <FlatList
        data={exercises}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{
          padding: theme.spacing.md,
          gap: theme.spacing.sm,
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardContent: {
    flex: 1,
    gap: 4,
  },
});
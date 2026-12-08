import React, { useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ROUTES } from '@app/navigation/routes';
import type { RootStackParamList } from '@app/navigation/types';
import { catalogRepository } from '@data/repositories/catalogRepository';
import {
  DEFAULT_EXERCISE_CONFIG,
  type ExerciseConfig,
  type ProgramExercise,
} from '@domain/program';
import { useProgramsStore } from '@features/programs/store/programsStore';
import { useTheme } from '@shared/theme/ThemeProvider';
import { Button } from '@shared/ui/Button';
import { Card } from '@shared/ui/Card';
import { Screen } from '@shared/ui/Screen';

type Props = NativeStackScreenProps<
  RootStackParamList,
  typeof ROUTES.PROGRAM_EDIT
>;

const createItemId = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

const parsePositiveInt = (value: string, fallback: number) => {
  const parsed = parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

export function ProgramEditScreen({ route, navigation }: Props) {
  const { theme } = useTheme();
  const programId = route.params?.programId;

  const existing = useProgramsStore(state =>
    programId ? state.programs.find(p => p.id === programId) : undefined,
  );
  const addProgram = useProgramsStore(state => state.addProgram);
  const updateProgram = useProgramsStore(state => state.updateProgram);

  const [name, setName] = useState(existing?.name ?? '');
  const [exercises, setExercises] = useState<ProgramExercise[]>(
    existing?.exercises ?? [],
  );
  const [pickerVisible, setPickerVisible] = useState(false);

  const allExercises = catalogRepository.getAllExercises();

  const handleAddExercise = (exerciseId: string) => {
    setExercises(prev => [
      ...prev,
      {
        id: createItemId(),
        exerciseId,
        config: { ...DEFAULT_EXERCISE_CONFIG },
      },
    ]);
    setPickerVisible(false);
  };

  const handleRemoveExercise = (itemId: string) => {
    setExercises(prev => prev.filter(item => item.id !== itemId));
  };

  const handleUpdateConfig = (
    itemId: string,
    field: keyof ExerciseConfig,
    rawValue: string,
  ) => {
    setExercises(prev =>
      prev.map(item =>
        item.id === itemId
          ? {
            ...item,
            config: {
              ...item.config,
              [field]: parsePositiveInt(
                rawValue,
                DEFAULT_EXERCISE_CONFIG[field],
              ),
            },
          }
          : item,
      ),
    );
  };

  const handleSave = async () => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      Alert.alert('Missing name', 'Please enter a program name.');
      return;
    }

    if (programId) {
      await updateProgram(programId, { name: trimmedName, exercises });
    } else {
      await addProgram({ name: trimmedName, exercises });
    }
    navigation.goBack();
  };

  return (
    <Screen edges={['left', 'right', 'bottom']}>
      <ScrollView
        contentContainerStyle={{
          padding: theme.spacing.md,
          gap: theme.spacing.md,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.field}>
          <Text
            style={[
              theme.typography.caption,
              { color: theme.colors.textSecondary },
            ]}
          >
            Program Name
          </Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="e.g. Upper A"
            placeholderTextColor={theme.colors.textSecondary}
            style={[
              styles.input,
              {
                color: theme.colors.textPrimary,
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
                borderRadius: theme.radii.md,
              },
            ]}
          />
        </View>

        <View style={{ gap: theme.spacing.sm }}>
          <Text
            style={[
              theme.typography.heading,
              { color: theme.colors.textPrimary },
            ]}
          >
            Exercises ({exercises.length})
          </Text>

          {exercises.map((item, index) => {
            const exercise = catalogRepository.getExerciseById(item.exerciseId);

            return (
              <Card key={item.id} style={styles.exerciseCard}>
                <View style={styles.exerciseHeader}>
                  <Text
                    style={[
                      theme.typography.cardTitle,
                      styles.exerciseTitle,
                      { color: theme.colors.textPrimary },
                    ]}
                  >
                    {index + 1}. {exercise?.name ?? item.exerciseId}
                  </Text>
                  <Pressable onPress={() => handleRemoveExercise(item.id)}>
                    <Text
                      style={[
                        theme.typography.caption,
                        { color: theme.colors.destructive },
                      ]}
                    >
                      Remove
                    </Text>
                  </Pressable>
                </View>

                <View style={styles.configRow}>
                  <View style={styles.configField}>
                    <Text
                      style={[
                        theme.typography.caption,
                        { color: theme.colors.textSecondary },
                      ]}
                    >
                      Sets
                    </Text>
                    <TextInput
                      keyboardType="number-pad"
                      defaultValue={String(item.config.sets)}
                      onEndEditing={e =>
                        handleUpdateConfig(item.id, 'sets', e.nativeEvent.text)
                      }
                      style={[
                        styles.numberInput,
                        {
                          color: theme.colors.textPrimary,
                          borderColor: theme.colors.border,
                          borderRadius: theme.radii.sm,
                        },
                      ]}
                    />
                  </View>

                  <View style={styles.configField}>
                    <Text
                      style={[
                        theme.typography.caption,
                        { color: theme.colors.textSecondary },
                      ]}
                    >
                      Reps
                    </Text>
                    <TextInput
                      keyboardType="number-pad"
                      defaultValue={String(item.config.reps)}
                      onEndEditing={e =>
                        handleUpdateConfig(item.id, 'reps', e.nativeEvent.text)
                      }
                      style={[
                        styles.numberInput,
                        {
                          color: theme.colors.textPrimary,
                          borderColor: theme.colors.border,
                          borderRadius: theme.radii.sm,
                        },
                      ]}
                    />
                  </View>

                  <View style={styles.configField}>
                    <Text
                      style={[
                        theme.typography.caption,
                        { color: theme.colors.textSecondary },
                      ]}
                    >
                      Rest (sec)
                    </Text>
                    <TextInput
                      keyboardType="number-pad"
                      defaultValue={String(item.config.restDurationSec)}
                      onEndEditing={e =>
                        handleUpdateConfig(
                          item.id,
                          'restDurationSec',
                          e.nativeEvent.text,
                        )
                      }
                      style={[
                        styles.numberInput,
                        {
                          color: theme.colors.textPrimary,
                          borderColor: theme.colors.border,
                          borderRadius: theme.radii.sm,
                        },
                      ]}
                    />
                  </View>
                </View>
              </Card>
            );
          })}

          <Button
            title="+ Add Exercise"
            variant="outline"
            onPress={() => setPickerVisible(true)}
          />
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
          title={programId ? 'Save Changes' : 'Create Program'}
          onPress={handleSave}
        />
      </View>

      <Modal
        visible={pickerVisible}
        animationType="slide"
        onRequestClose={() => setPickerVisible(false)}
      >
        <Screen>
          <View
            style={[
              styles.modalHeader,
              {
                padding: theme.spacing.md,
                borderBottomColor: theme.colors.border,
              },
            ]}
          >
            <Text
              style={[
                theme.typography.heading,
                { color: theme.colors.textPrimary },
              ]}
            >
              Select Exercise
            </Text>
            <Pressable onPress={() => setPickerVisible(false)}>
              <Text
                style={[
                  theme.typography.body,
                  { color: theme.colors.primary },
                ]}
              >
                Close
              </Text>
            </Pressable>
          </View>

          <ScrollView
            contentContainerStyle={{
              padding: theme.spacing.md,
              gap: theme.spacing.sm,
            }}
          >
            {allExercises.map(exercise => (
              <Pressable
                key={exercise.id}
                onPress={() => handleAddExercise(exercise.id)}
                style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
              >
                <Card>
                  <Text
                    style={[
                      theme.typography.cardTitle,
                      { color: theme.colors.textPrimary },
                    ]}
                  >
                    {exercise.name}
                  </Text>
                </Card>
              </Pressable>
            ))}
          </ScrollView>
        </Screen>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: 6,
  },
  input: {
    height: 48,
    paddingHorizontal: 14,
    borderWidth: 1,
    fontSize: 15,
  },
  exerciseCard: {
    gap: 12,
  },
  exerciseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  exerciseTitle: {
    flex: 1,
  },
  configRow: {
    flexDirection: 'row',
    gap: 10,
  },
  configField: {
    flex: 1,
    gap: 4,
  },
  numberInput: {
    height: 40,
    paddingHorizontal: 10,
    borderWidth: 1,
    fontSize: 14,
    textAlign: 'center',
  },
  footer: {
    borderTopWidth: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
  },
});
import type { Exercise } from '@domain/exercise';

export const EXERCISES: Exercise[] = [
  // Chest
  {
    id: 'bench-press',
    categoryId: 'chest',
    name: 'Bench Press',
    description:
      'Lie flat on a bench, grip the bar slightly wider than shoulder-width, lower it to your mid-chest with control, and press back up.',
    imageKey: 'bench-press',
  },
  {
    id: 'incline-dumbbell-press',
    categoryId: 'chest',
    name: 'Incline Dumbbell Press',
    description:
      'Set the bench to 30–45 degrees. Press dumbbells up from shoulder level until your arms are extended, keeping your shoulder blades retracted.',
    imageKey: 'incline-dumbbell-press',
  },
  {
    id: 'pec-deck',
    categoryId: 'chest',
    name: 'Pec Deck Fly',
    description:
      'Sit with your back flat against the pad, bring the handles together in front of your chest with a slight bend in your elbows, then return slowly.',
    imageKey: 'pec-deck',
  },

  // Back
  {
    id: 'pull-ups',
    categoryId: 'back',
    name: 'Pull-Ups',
    description:
      'Grip the bar wider than shoulder-width with palms facing away. Pull your chest toward the bar until your chin clears it, then lower under control.',
    imageKey: 'pull-ups',
  },
  {
    id: 't-bar-row',
    categoryId: 'back',
    name: 'T-Bar Row',
    description:
      'Hinge at the hips with a neutral spine, pull the handle toward your lower chest while squeezing your shoulder blades together, and lower slowly.',
    imageKey: 't-bar-row',
  },
  {
    id: 'lat-pulldown',
    categoryId: 'back',
    name: 'Lat Pulldown',
    description:
      'Sit with thighs secured under the pad. Pull the bar down to your upper chest by driving your elbows down, then extend back up smoothly.',
    imageKey: 'lat-pulldown',
  },

  // Legs
  {
    id: 'leg-press',
    categoryId: 'legs',
    name: 'Leg Press',
    description:
      'Place feet shoulder-width apart on the platform. Lower the sled until your knees reach roughly 90 degrees, then press back up without locking your knees.',
    imageKey: 'leg-press',
  },
  {
    id: 'leg-extension',
    categoryId: 'legs',
    name: 'Leg Extension',
    description:
      'Adjust the pad just above your ankles. Extend your knees smoothly to lift the weight, pause briefly at the top, and lower with control.',
    imageKey: 'leg-extension',
  },
  {
    id: 'lying-leg-curl',
    categoryId: 'legs',
    name: 'Lying Leg Curl',
    description:
      'Lie face down with the pad behind your ankles. Curl your heels toward your glutes while keeping your hips pressed into the bench.',
    imageKey: 'lying-leg-curl',
  },
  {
    id: 'calf-raise',
    categoryId: 'legs',
    name: 'Standing Calf Raise',
    description:
      'Stand with the balls of your feet on the edge of the platform. Lower your heels for a full stretch, then push up onto your toes.',
    imageKey: 'calf-raise',
  },

  // Shoulders
  {
    id: 'overhead-press',
    categoryId: 'shoulders',
    name: 'Overhead Press',
    description:
      'Press the barbell or dumbbells from shoulder height straight overhead while bracing your core, then lower back to the starting position.',
    imageKey: 'overhead-press',
  },
  {
    id: 'lateral-raise',
    categoryId: 'shoulders',
    name: 'Side Lateral Raise',
    description:
      'With a slight bend in the elbows, raise the dumbbells out to your sides until your arms are parallel to the floor, then lower slowly.',
    imageKey: 'lateral-raise',
  },

  // Arms
  {
    id: 'cable-curl',
    categoryId: 'arms',
    name: 'Cable Bicep Curl',
    description:
      'Keep your elbows pinned to your sides and curl the attachment upward toward your shoulders, then lower with full tension.',
    imageKey: 'cable-curl',
  },
  {
    id: 'cable-tricep-extension',
    categoryId: 'arms',
    name: 'Cable Tricep Extension',
    description:
      'Keep your upper arms fixed at your sides and push the handle down until your elbows are fully extended, then return to 90 degrees.',
    imageKey: 'cable-tricep-extension',
  },

  // Core
  {
    id: 'cable-crunch',
    categoryId: 'core',
    name: 'Cable Crunch',
    description:
      'Kneel below a high pulley holding the rope by your head. Flex your spine to bring your elbows toward your thighs, then return under control.',
    imageKey: 'cable-crunch',
  },
  {
    id: 'hyperextension',
    categoryId: 'core',
    name: 'Hyperextension',
    description:
      'Position your hips on the pad with ankles locked. Lower your torso with a flat back and raise back up until your body forms a straight line.',
    imageKey: 'hyperextension',
  },
];
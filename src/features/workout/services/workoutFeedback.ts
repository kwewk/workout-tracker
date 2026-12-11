import { Vibration } from 'react-native';

export const workoutFeedback = {
  notifyRestFinished(): void {
    Vibration.vibrate([0, 250, 150, 250]);
  },
};
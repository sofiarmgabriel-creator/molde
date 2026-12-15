// Shared motion helpers for the app components.
import { useRef } from 'react';
import { Animated } from 'react-native';
import { useTheme } from './theme';

/** The liquid squash: in with the "feedback" spring, out with the "move" spring. Off with Reduce motion. */
export function useSquash(squashX = 0.03, squashY = 0.08) {
  const t = useTheme();
  const v = useRef(new Animated.Value(0)).current;
  const to = (toValue: number, spring: typeof t.motion.move) =>
    Animated.spring(v, { toValue, ...spring, useNativeDriver: true }).start();
  return {
    pressIn: () => { if (!t.reduceMotion) to(1, t.motion.feedback); },
    pressOut: () => { if (!t.reduceMotion) to(0, t.motion.move); else v.setValue(0); },
    transform: [
      { scaleX: v.interpolate({ inputRange: [0, 1], outputRange: [1, 1 + squashX] }) },
      { scaleY: v.interpolate({ inputRange: [0, 1], outputRange: [1, 1 - squashY] }) },
    ],
  };
}

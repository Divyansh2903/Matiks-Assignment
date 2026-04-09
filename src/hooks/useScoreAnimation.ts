import {
  useSharedValue,
  useDerivedValue,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { useCallback } from 'react';
import { TIMING } from '@/constants/theme';

export function useScoreAnimation(targetScore: number) {
  const score = useSharedValue(0);

  const displayScore = useDerivedValue(() => {
    return Math.round(score.value);
  });

  const start = useCallback(
    (onComplete?: () => void) => {
      const overshoot = targetScore * 1.05;

      score.value = withSequence(
        withTiming(overshoot, {
          duration: TIMING.scoreCount,
          easing: Easing.out(Easing.cubic),
        }),
        withTiming(targetScore, {
          duration: 300,
          easing: Easing.inOut(Easing.cubic),
        }, (finished) => {
          if (finished && onComplete) {
            onComplete();
          }
        })
      );
    },
    [targetScore, score]
  );

  return { score, displayScore, start };
}

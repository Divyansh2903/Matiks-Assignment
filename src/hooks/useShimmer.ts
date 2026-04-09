import {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { useEffect } from 'react';
import { TIMING } from '@/constants/theme';

export function useShimmer(width: number) {
  const translateX = useSharedValue(-width);

  useEffect(() => {
    translateX.value = withRepeat(
      withTiming(width, {
        duration: TIMING.shimmerLoop,
        easing: Easing.inOut(Easing.ease),
      }),
      -1
    );
  }, [width, translateX]);

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return shimmerStyle;
}

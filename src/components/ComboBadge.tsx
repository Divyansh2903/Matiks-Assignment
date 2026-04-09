import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedReaction,
  withSequence,
  withSpring,
  withRepeat,
  withTiming,
  withDelay,
  SharedValue,
} from 'react-native-reanimated';
import { COLORS, SPRINGS, TIMING, TYPOGRAPHY } from '@/constants/theme';

interface ComboBadgeProps {
  streak: number;
  visible: SharedValue<number>;
}

export function ComboBadge({ streak, visible }: ComboBadgeProps) {
  const badgeScale = useSharedValue(0);
  const flameScale = useSharedValue(1);
  const flameOpacity = useSharedValue(1);

  useAnimatedReaction(
    () => visible.value,
    (current, previous) => {
      if (current === 1 && previous !== 1) {
        badgeScale.value = withSequence(
          withSpring(1.15, SPRINGS.bouncy),
          withSpring(1.0, SPRINGS.gentle)
        );

        flameScale.value = withDelay(
          400,
          withRepeat(
            withSequence(
              withTiming(1.25, { duration: TIMING.flamePulse }),
              withTiming(1.0, { duration: TIMING.flamePulse })
            ),
            -1,
            true
          )
        );

        flameOpacity.value = withDelay(
          400,
          withRepeat(
            withSequence(
              withTiming(0.65, { duration: TIMING.flamePulse }),
              withTiming(1.0, { duration: TIMING.flamePulse })
            ),
            -1,
            true
          )
        );
      }
    }
  );

  const badgeStyle = useAnimatedStyle(() => ({
    transform: [{ scale: badgeScale.value }],
  }));

  const flameStyle = useAnimatedStyle(() => ({
    transform: [{ scale: flameScale.value }],
    opacity: flameOpacity.value,
  }));

  return (
    <Animated.View style={[styles.container, badgeStyle]}>
      <Animated.Text style={[styles.flame, flameStyle]}>
        🔥
      </Animated.Text>
      <View style={styles.textContainer}>
        <Text style={styles.streak}>{streak}</Text>
        <Text style={styles.label}>Combo Streak!</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 107, 53, 0.15)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 107, 53, 0.3)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginBottom: 24,
    alignSelf: 'center',
  },
  flame: {
    fontSize: 28,
    marginRight: 8,
  },
  textContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  streak: {
    color: COLORS.combo,
    fontSize: TYPOGRAPHY.combo.fontSize,
    fontWeight: TYPOGRAPHY.combo.fontWeight,
  },
  label: {
    color: COLORS.combo,
    fontSize: TYPOGRAPHY.combo.fontSize,
    fontWeight: '500',
  },
});

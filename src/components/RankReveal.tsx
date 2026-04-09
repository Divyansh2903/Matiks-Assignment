import { StyleSheet, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedReaction,
  withTiming,
  Easing,
  SharedValue,
} from 'react-native-reanimated';
import { COLORS, TYPOGRAPHY } from '@/constants/theme';

interface RankRevealProps {
  rank: number;
  totalPlayers: number;
  visible: SharedValue<number>;
}

export function RankReveal({ rank, totalPlayers, visible }: RankRevealProps) {
  const translateY = useSharedValue(50);
  const opacity = useSharedValue(0);

  useAnimatedReaction(
    () => visible.value,
    (current, previous) => {
      if (current === 1 && previous !== 1) {
        const config = {
          duration: 400,
          easing: Easing.out(Easing.cubic),
        };

        translateY.value = withTiming(0, config);
        opacity.value = withTiming(1, config);
      }
    }
  );

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <Text style={styles.hash}>#</Text>
      <Text style={styles.rank}>{rank}</Text>
      <Text style={styles.of}>of {totalPlayers.toLocaleString()}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
    marginBottom: 32,
    gap: 4,
  },
  hash: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.rank.fontSize,
    fontWeight: TYPOGRAPHY.rank.fontWeight,
  },
  rank: {
    color: COLORS.text,
    fontSize: 36,
    fontWeight: '800',
  },
  of: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.rank.fontSize,
    fontWeight: TYPOGRAPHY.rank.fontWeight,
  },
});

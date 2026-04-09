import { StyleSheet, Text, Pressable, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedReaction,
  withTiming,
  withSpring,
  Easing,
  SharedValue,
} from 'react-native-reanimated';
import { useShimmer } from '@/hooks/useShimmer';
import { COLORS, SPRINGS, TYPOGRAPHY } from '@/constants/theme';

const BUTTON_WIDTH = 240;

interface ShareButtonProps {
  visible: SharedValue<number>;
}

export function ShareButton({ visible }: ShareButtonProps) {
  const buttonScale = useSharedValue(1);
  const entryOpacity = useSharedValue(0);
  const entryTranslateY = useSharedValue(20);

  const shimmerStyle = useShimmer(BUTTON_WIDTH);

  useAnimatedReaction(
    () => visible.value,
    (current, previous) => {
      if (current === 1 && previous !== 1) {
        entryOpacity.value = withTiming(1, { duration: 400 });
        entryTranslateY.value = withTiming(0, {
          duration: 400,
          easing: Easing.out(Easing.cubic),
        });
      }
    }
  );

  const handlePressIn = () => {
    buttonScale.value = withTiming(0.92, { duration: 100 });
  };

  const handlePressOut = () => {
    buttonScale.value = withSpring(1, SPRINGS.snappy);
  };

  const buttonStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: buttonScale.value },
      { translateY: entryTranslateY.value },
    ],
    opacity: entryOpacity.value,
  }));

  return (
    <Animated.View style={buttonStyle}>
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={styles.button}
      >
        <Text style={styles.text}>Share Result</Text>
        <View style={styles.shimmerMask}>
          <Animated.View style={[styles.shimmerStrip, shimmerStyle]} />
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    width: BUTTON_WIDTH,
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: COLORS.share,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    overflow: 'hidden',
  },
  text: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.button.fontSize,
    fontWeight: TYPOGRAPHY.button.fontWeight,
    zIndex: 1,
  },
  shimmerMask: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
    borderRadius: 14,
  },
  shimmerStrip: {
    width: 40,
    height: '200%',
    backgroundColor: COLORS.shimmer,
    transform: [{ skewX: '-20deg' }],
    top: '-50%',
  },
});

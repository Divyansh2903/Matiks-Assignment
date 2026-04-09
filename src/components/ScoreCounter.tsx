import { useEffect } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import Animated, {
  useAnimatedProps,
} from 'react-native-reanimated';
import { useScoreAnimation } from '@/hooks/useScoreAnimation';
import { COLORS, TYPOGRAPHY } from '@/constants/theme';

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

function formatWithCommas(n: number): string {
  'worklet';
  const str = String(n);
  let result = '';
  for (let i = 0; i < str.length; i++) {
    if (i > 0 && (str.length - i) % 3 === 0) {
      result += ',';
    }
    result += str[i];
  }
  return result;
}

interface ScoreCounterProps {
  targetScore: number;
  onComplete?: () => void;
}

export function ScoreCounter({ targetScore, onComplete }: ScoreCounterProps) {
  const { displayScore, start } = useScoreAnimation(targetScore);

  useEffect(() => {
    start(onComplete);
  }, [start, onComplete]);

  const animatedProps = useAnimatedProps(() => ({
    text: formatWithCommas(displayScore.value),
    defaultValue: '0',
  }));

  return (
    <View style={styles.container}>
      <Animated.Text style={styles.label}>YOUR SCORE</Animated.Text>
      <AnimatedTextInput
        underlineColorAndroid="transparent"
        editable={false}
        style={styles.score}
        animatedProps={animatedProps}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 24,
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.label.fontSize,
    fontWeight: TYPOGRAPHY.label.fontWeight,
    letterSpacing: 3,
    marginBottom: 8,
  },
  score: {
    color: COLORS.accent,
    fontSize: TYPOGRAPHY.score.fontSize,
    fontWeight: TYPOGRAPHY.score.fontWeight,
    padding: 0,
    textAlign: 'center',
    minWidth: 200,
  },
});

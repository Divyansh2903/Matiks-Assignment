import { useCallback } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { ScoreCounter } from '@/components/ScoreCounter';
import { ComboBadge } from '@/components/ComboBadge';
import { RankReveal } from '@/components/RankReveal';
import { ShareButton } from '@/components/ShareButton';
import { ConfettiCanvas } from '@/components/ConfettiCanvas';
import { COLORS, TIMING } from '@/constants/theme';

const PLAYER_SCORE = 2840;
const COMBO_STREAK = 7;
const PLAYER_RANK = 3;
const TOTAL_PLAYERS = 1200;

export default function ScoreRevealScreen() {
  const insets = useSafeAreaInsets();

  const comboVisible = useSharedValue(0);
  const rankVisible = useSharedValue(0);
  const shareVisible = useSharedValue(0);
  const confettiTrigger = useSharedValue(0);

  const onScoreComplete = useCallback(() => {
    'worklet';
    comboVisible.value = withTiming(1, { duration: 1 });
    confettiTrigger.value = withTiming(1, { duration: 1 });
    rankVisible.value = withDelay(TIMING.rankDelay, withTiming(1, { duration: 1 }));
    shareVisible.value = withDelay(TIMING.shareEntryDelay, withTiming(1, { duration: 1 }));
  }, [comboVisible, rankVisible, shareVisible, confettiTrigger]);

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 40 }]}>
      <ConfettiCanvas trigger={confettiTrigger} />
      <View style={styles.content}>
        <ScoreCounter targetScore={PLAYER_SCORE} onComplete={onScoreComplete} />
        <ComboBadge streak={COMBO_STREAK} visible={comboVisible} />
        <RankReveal
          rank={PLAYER_RANK}
          totalPlayers={TOTAL_PLAYERS}
          visible={rankVisible}
        />
      </View>

      <View style={[styles.bottom, { paddingBottom: insets.bottom + 24 }]}>
        <ShareButton visible={shareVisible} />
        <Text style={styles.branding}>Plays on Matiks</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  bottom: {
    alignItems: 'center',
    gap: 20,
    paddingHorizontal: 24,
  },
  branding: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 1,
  },
});

# Matiks - Post-Game Score Reveal

Animated score reveal screen for a multiplayer math duel app, built with React Native (Expo) and Reanimated 3.

## Demo & APK

[Demo Video & APK Download](https://drive.google.com/drive/folders/1kFK18zYth0Fk398MW5uOJ2PdGEOPv6Fy?usp=sharing)

## Features

1. **Score Counter** - Animated tick-up from 0 to final score with overshoot
2. **Combo Streak Badge** - Bounce-in entry (scale 0 -> 1.15 -> 1.0) + looping flame pulse
3. **Rank Reveal** - Slide-up with fade, staggered 200ms after score completes
4. **Share Button** - Looping diagonal shimmer + press scale feedback
5. **Confetti Burst (Bonus)** - Skia canvas particle system with randomized trajectory, rotation, and fade-out

## Tech Stack

- React Native (Expo SDK 55)
- Reanimated 4 (v3-compatible APIs)
- @shopify/react-native-skia (confetti)
- TypeScript (strict mode)

## Reanimated APIs Used

`useSharedValue`, `useAnimatedStyle`, `useAnimatedReaction`, `useDerivedValue`, `useAnimatedProps`, `withSpring`, `withTiming`, `withSequence`, `withRepeat`, `withDelay`

## Project Structure

```
src/
  app/
    _layout.tsx
    index.tsx
  components/
    ScoreCounter.tsx
    ComboBadge.tsx
    RankReveal.tsx
    ShareButton.tsx
    ConfettiCanvas.tsx
  hooks/
    useScoreAnimation.ts
    useShimmer.ts
  constants/
    theme.ts
```

## Run Locally

```bash
pnpm install
node node_modules/@shopify/react-native-skia/scripts/install-skia.mjs
pnpm exec expo prebuild --clean
pnpm exec expo run:android
```

Requires Android SDK and NDK installed.

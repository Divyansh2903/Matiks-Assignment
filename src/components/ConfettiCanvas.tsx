import { useMemo } from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import {
  Canvas,
  RoundedRect,
  vec,
  Group,
} from '@shopify/react-native-skia';
import {
  useSharedValue,
  useDerivedValue,
  useAnimatedReaction,
  withTiming,
  Easing,
  SharedValue,
} from 'react-native-reanimated';

const PARTICLE_COUNT = 50;
const DURATION = 2500;
const GRAVITY = 900;

const CONFETTI_COLORS = [
  '#FFD700',
  '#FF6B35',
  '#4F8EF7',
  '#FF4081',
  '#7C4DFF',
  '#00E676',
  '#FF1744',
  '#00BCD4',
];

interface Particle {
  startX: number;
  startY: number;
  velocityX: number;
  velocityY: number;
  rotationSpeed: number;
  color: string;
  w: number;
  h: number;
}

interface ConfettiCanvasProps {
  trigger: SharedValue<number>;
}

export function ConfettiCanvas({ trigger }: ConfettiCanvasProps) {
  const { width, height } = useWindowDimensions();
  const progress = useSharedValue(0);

  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: PARTICLE_COUNT }, () => ({
      startX: width / 2 + (Math.random() - 0.5) * 80,
      startY: height * 0.3,
      velocityX: (Math.random() - 0.5) * 600,
      velocityY: -350 - Math.random() * 450,
      rotationSpeed: (Math.random() - 0.5) * 720,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      w: 6 + Math.random() * 6,
      h: 10 + Math.random() * 8,
    }));
  }, [width, height]);

  useAnimatedReaction(
    () => trigger.value,
    (current, previous) => {
      if (current === 1 && previous !== 1) {
        progress.value = 0;
        progress.value = withTiming(1, {
          duration: DURATION,
          easing: Easing.out(Easing.quad),
        });
      }
    }
  );

  return (
    <Canvas style={StyleSheet.absoluteFill} pointerEvents="none">
      {particles.map((particle, i) => (
        <ConfettiParticle key={i} particle={particle} progress={progress} />
      ))}
    </Canvas>
  );
}

function ConfettiParticle({
  particle,
  progress,
}: {
  particle: Particle;
  progress: SharedValue<number>;
}) {
  const x = useDerivedValue(() => {
    const t = progress.value * (DURATION / 1000);
    return particle.startX + particle.velocityX * t;
  });

  const y = useDerivedValue(() => {
    const t = progress.value * (DURATION / 1000);
    return particle.startY + particle.velocityY * t + 0.5 * GRAVITY * t * t;
  });

  const opacity = useDerivedValue(() => {
    return Math.max(0, 1 - progress.value * 1.1);
  });

  const origin = useDerivedValue(() => {
    return vec(x.value + particle.w / 2, y.value + particle.h / 2);
  });

  const transform = useDerivedValue(() => {
    const degrees = particle.rotationSpeed * progress.value;
    return [{ rotate: (degrees * Math.PI) / 180 }];
  });

  return (
    <Group transform={transform} origin={origin} opacity={opacity}>
      <RoundedRect
        x={x}
        y={y}
        width={particle.w}
        height={particle.h}
        r={2}
        color={particle.color}
      />
    </Group>
  );
}

import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import type { SpendPoint } from '../data/types';
import { colors, space } from '../theme';
import { ui } from '../copy';

type Props = {
  series: SpendPoint[];
  /** When true, bars grow left-to-right. Reset to false on dismiss. */
  active?: boolean;
};

const CHART_HEIGHT = 128;
const BAR_WIDTH = 22;
const BAR_GAP = 16;
const BAR_STAGGER = 90;

function Bar({
  value,
  max,
  color,
  delay,
  active,
  label,
}: {
  value: number;
  max: number;
  color: string;
  delay: number;
  active: boolean;
  label: string;
}) {
  const progress = useSharedValue(0);
  const bloom = useSharedValue(0);
  const labelReveal = useSharedValue(0);
  const target = max > 0 ? value / max : 0;

  useEffect(() => {
    if (active) {
      progress.value = 0;
      bloom.value = 0;
      labelReveal.value = 0;

      // Height: ease out, then a soft settle past the target and back.
      progress.value = withDelay(
        delay,
        withSequence(
          withTiming(target * 1.08, {
            duration: 380,
            easing: Easing.out(Easing.cubic),
          }),
          withSpring(target, {
            damping: 16,
            stiffness: 160,
            mass: 0.55,
          }),
        ),
      );

      // Width "bloom" as the bar rises - narrow, then full.
      bloom.value = withDelay(
        delay,
        withSequence(
          withTiming(1, {
            duration: 320,
            easing: Easing.out(Easing.quad),
          }),
          withTiming(0, {
            duration: 220,
            easing: Easing.inOut(Easing.quad),
          }),
        ),
      );

      labelReveal.value = withDelay(
        delay + 160,
        withTiming(1, {
          duration: 280,
          easing: Easing.out(Easing.cubic),
        }),
      );
    } else {
      progress.value = 0;
      bloom.value = 0;
      labelReveal.value = 0;
    }
  }, [active, bloom, delay, labelReveal, progress, target]);

  const barStyle = useAnimatedStyle(() => {
    const height = progress.value * CHART_HEIGHT;
    const scaleX = interpolate(bloom.value, [0, 1], [1, 0.72]);
    const opacity =
      target <= 0
        ? interpolate(bloom.value, [0, 0.5, 1], [0, 0.4, 0.25])
        : interpolate(progress.value, [0, target * 0.12, target], [0, 1, 1]);

    return {
      height: target <= 0 ? interpolate(bloom.value, [0, 1], [0, 4]) : height,
      opacity,
      transform: [{ scaleX }],
    };
  });

  const labelStyle = useAnimatedStyle(() => ({
    opacity: labelReveal.value,
    transform: [
      {
        translateY: interpolate(labelReveal.value, [0, 1], [6, 0]),
      },
    ],
  }));

  return (
    <View style={styles.barColumn}>
      <View style={styles.barTrack}>
        <Animated.View style={[styles.bar, { backgroundColor: color }, barStyle]} />
      </View>
      <Animated.Text style={[styles.label, labelStyle]}>{label}</Animated.Text>
    </View>
  );
}

export function SpendChart({ series, active = true }: Props) {
  const max = Math.max(...series.map((p) => p.amountPln), 100);
  const niceMax = Math.ceil(max / 100) * 100;

  return (
    <View style={styles.wrap}>
      <Text style={styles.caption}>{ui.insightSpend}</Text>
      <View style={styles.chart}>
        <View style={styles.barsRow}>
          {series.map((point, index) => (
            <Bar
              key={point.month}
              value={point.amountPln}
              max={niceMax}
              color={point.amountPln === 0 ? colors.barMuted : colors.bar}
              delay={index * BAR_STAGGER}
              active={active}
              label={point.label}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginTop: space.md,
  },
  caption: {
    fontSize: 12,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    color: colors.inkFaint,
    marginBottom: space.sm,
  },
  chart: {
    height: CHART_HEIGHT + 22,
  },
  barsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: CHART_HEIGHT + 22,
    gap: BAR_GAP,
  },
  barColumn: {
    width: BAR_WIDTH,
    alignItems: 'center',
  },
  barTrack: {
    height: CHART_HEIGHT,
    width: BAR_WIDTH,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  bar: {
    width: BAR_WIDTH,
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
  },
  label: {
    marginTop: 6,
    fontSize: 11,
    color: colors.inkFaint,
  },
});

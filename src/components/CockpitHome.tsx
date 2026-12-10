import { useCallback, useMemo, useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import type { BottomSheetModal } from '@gorhom/bottom-sheet';
import rawData from '../data/mock.json';
import type { AppData } from '../data/types';
import {
  getHealthState,
  pickRandomInsight,
  vehicleLabel,
} from '../data/selectors';
import type { Insight } from '../data/types';
import { healthBadge, healthStatusLine, severityLabel, ui } from '../copy';
import { colors, space } from '../theme';
import { InsightSheet } from './InsightSheet';

const data = rawData as AppData;

export function CockpitHome() {
  const insets = useSafeAreaInsets();
  const sheetRef = useRef<BottomSheetModal>(null);
  const [acknowledged, setAcknowledged] = useState<Set<string>>(() => new Set());
  const [insight, setInsight] = useState<Insight | undefined>();
  const lastInsightId = useRef<string | undefined>(undefined);

  const healthState = useMemo(
    () => getHealthState(data.healthScore, data.signals, acknowledged),
    [acknowledged],
  );

  const healthColor =
    healthState === 'healthy'
      ? colors.healthy
      : healthState === 'attention'
        ? colors.attention
        : colors.urgent;

  const acknowledge = useCallback((id: string) => {
    setAcknowledged((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }, []);

  const openInsight = useCallback(() => {
    const next = pickRandomInsight(data.insights, lastInsightId.current);
    if (!next) return;
    lastInsightId.current = next.id;
    setInsight(next);
    // After paint so content is committed before the sheet slides open.
    requestAnimationFrame(() => {
      sheetRef.current?.present();
    });
  }, []);

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />
      <View style={styles.atmosphere} pointerEvents="none" />
      <View style={styles.atmosphereSoft} pointerEvents="none" />

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: insets.bottom + 108 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.brand}>{ui.brand}</Text>
          <Text style={styles.vehicle}>{vehicleLabel(data)}</Text>
          <Text style={styles.mileage}>{ui.mileage(data.vehicle.mileageKm)}</Text>
        </View>

        <View style={styles.healthBlock}>
          <Text style={styles.sectionLabel}>{ui.healthCaption}</Text>
          <View style={styles.healthRow}>
            <Text style={[styles.score, { color: healthColor }]}>
              {data.healthScore}
            </Text>
            <View style={styles.healthMeta}>
              <View style={[styles.badge, { borderColor: healthColor }]}>
                <Text style={[styles.badgeText, { color: healthColor }]}>
                  {healthBadge[healthState]}
                </Text>
              </View>
              <Text style={styles.statusLine}>
                {healthStatusLine[healthState]}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{ui.nextAction}</Text>
          <Text style={styles.actionTitle}>{data.upcoming.title}</Text>
          <Text style={styles.actionDue}>{data.upcoming.dueLabel}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{ui.signals}</Text>
          {data.signals.map((signal, index) => {
            const done = acknowledged.has(signal.id);
            const tone =
              signal.severity === 'urgent'
                ? colors.urgent
                : signal.severity === 'soon'
                  ? colors.attention
                  : colors.healthy;

            return (
              <Pressable
                key={signal.id}
                onPress={() => acknowledge(signal.id)}
                style={({ pressed }) => [
                  styles.signalRow,
                  index === 0 && styles.signalFirst,
                  done && styles.signalDone,
                  pressed && !done && styles.signalPressed,
                ]}
                accessibilityRole="button"
                accessibilityState={{ selected: done }}
              >
                <View style={[styles.severityDot, { backgroundColor: tone }]} />
                <View style={styles.signalCopy}>
                  <View style={styles.signalTitleRow}>
                    <Text style={[styles.signalTitle, done && styles.dimText]}>
                      {signal.title}
                    </Text>
                    <Text style={[styles.severityLabel, { color: tone }]}>
                      {done ? ui.done : severityLabel[signal.severity]}
                    </Text>
                  </View>
                  <Text style={[styles.signalDetail, done && styles.dimText]}>
                    {signal.detail}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <View
        style={[
          styles.ctaBar,
          { paddingBottom: Math.max(insets.bottom, space.md) },
        ]}
      >
        <Pressable
          onPress={openInsight}
          style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]}
          accessibilityRole="button"
        >
          <Text style={styles.ctaText}>{ui.showInsight}</Text>
        </Pressable>
      </View>

      <InsightSheet
        ref={sheetRef}
        insight={insight}
        spendSeries={data.spendSeries}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  atmosphere: {
    position: 'absolute',
    top: -80,
    right: -60,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: 'rgba(47, 93, 80, 0.12)',
  },
  atmosphereSoft: {
    position: 'absolute',
    top: 180,
    left: -100,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: 'rgba(183, 121, 31, 0.08)',
  },
  scroll: {
    paddingHorizontal: space.lg,
    paddingTop: space.md,
  },
  header: {
    marginBottom: space.xl,
  },
  brand: {
    fontSize: 13,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: colors.mark,
    fontWeight: '700',
    marginBottom: space.sm,
  },
  vehicle: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    letterSpacing: -0.4,
    color: colors.ink,
  },
  mileage: {
    marginTop: 4,
    fontSize: 14,
    color: colors.inkFaint,
  },
  healthBlock: {
    marginBottom: space.xl,
  },
  sectionLabel: {
    fontSize: 12,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: colors.inkFaint,
    fontWeight: '600',
    marginBottom: space.sm,
  },
  healthRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: space.md,
  },
  score: {
    fontSize: 72,
    lineHeight: 76,
    fontWeight: '700',
    letterSpacing: -2.5,
  },
  healthMeta: {
    flex: 1,
    paddingBottom: 10,
    gap: 8,
  },
  badge: {
    alignSelf: 'flex-start',
    borderWidth: 1.5,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  statusLine: {
    fontSize: 15,
    lineHeight: 20,
    color: colors.inkMuted,
  },
  section: {
    marginBottom: space.xl,
  },
  actionTitle: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '600',
    color: colors.ink,
    letterSpacing: -0.3,
  },
  actionDue: {
    marginTop: 4,
    fontSize: 15,
    color: colors.mark,
    fontWeight: '600',
  },
  signalRow: {
    flexDirection: 'row',
    gap: space.sm,
    paddingVertical: space.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.line,
  },
  signalFirst: {
    borderTopWidth: 0,
    paddingTop: space.xs,
  },
  signalDone: {
    opacity: 0.42,
  },
  signalPressed: {
    opacity: 0.7,
  },
  severityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 7,
  },
  signalCopy: {
    flex: 1,
  },
  signalTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: space.sm,
    marginBottom: 4,
  },
  signalTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: colors.ink,
  },
  severityLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  signalDetail: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.inkMuted,
  },
  dimText: {
    color: colors.inkFaint,
  },
  ctaBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: space.lg,
    paddingTop: space.sm,
    backgroundColor: 'rgba(232, 228, 220, 0.92)',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.line,
  },
  cta: {
    backgroundColor: colors.ink,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  ctaPressed: {
    transform: [{ scale: 0.985 }],
    opacity: 0.92,
  },
  ctaText: {
    color: colors.surfaceSolid,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});

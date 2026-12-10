import { forwardRef, useCallback, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetScrollView,
  type BottomSheetBackdropProps,
  type BottomSheetModal as BottomSheetModalType,
} from '@gorhom/bottom-sheet';
import { Image } from 'expo-image';
import * as Haptics from 'expo-haptics';
import type { Insight, SpendPoint } from '../data/types';
import { colors, space } from '../theme';
import { SpendChart } from './SpendChart';

type Props = {
  insight: Insight | undefined;
  spendSeries: SpendPoint[];
  onDismiss?: () => void;
};

export const InsightSheet = forwardRef<BottomSheetModalType, Props>(
  function InsightSheet({ insight, spendSeries, onDismiss }, ref) {
    const snapPoints = useMemo(() => ['78%'], []);
    const [chartActive, setChartActive] = useState(false);

    const renderBackdrop = useCallback(
      (props: BottomSheetBackdropProps) => (
        <BottomSheetBackdrop
          {...props}
          appearsOnIndex={0}
          disappearsOnIndex={-1}
          opacity={0.45}
          pressBehavior="close"
        />
      ),
      [],
    );

    const handleChange = useCallback((index: number) => {
      if (index === 0) {
        setChartActive(true);
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      } else if (index === -1) {
        setChartActive(false);
      }
    }, []);

    const handleDismiss = useCallback(() => {
      setChartActive(false);
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onDismiss?.();
    }, [onDismiss]);

    return (
      <BottomSheetModal
        ref={ref}
        snapPoints={snapPoints}
        enablePanDownToClose
        backdropComponent={renderBackdrop}
        onChange={handleChange}
        onDismiss={handleDismiss}
        handleIndicatorStyle={styles.handle}
        backgroundStyle={styles.sheetBg}
        animationConfigs={{
          damping: 28,
          stiffness: 220,
          mass: 0.7,
          overshootClamping: true,
        }}
      >
        <BottomSheetScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {insight ? (
            <View>
              <Text style={styles.kicker}>Insight</Text>
              <Text style={styles.title}>{insight.title}</Text>
              <Image
                source={require('../../assets/insight-garage.jpg')}
                style={styles.image}
                contentFit="cover"
              />
              <Text style={styles.body}>{insight.body}</Text>
              <SpendChart series={spendSeries} active={chartActive} />
            </View>
          ) : null}
        </BottomSheetScrollView>
      </BottomSheetModal>
    );
  },
);

const styles = StyleSheet.create({
  sheetBg: {
    backgroundColor: colors.sheet,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  handle: {
    backgroundColor: colors.inkFaint,
    width: 42,
  },
  content: {
    paddingHorizontal: space.lg,
    paddingBottom: space.xxl,
  },
  kicker: {
    fontSize: 12,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: colors.mark,
    fontWeight: '600',
    marginBottom: space.xs,
  },
  title: {
    fontSize: 26,
    lineHeight: 32,
    fontWeight: '700',
    letterSpacing: -0.6,
    color: colors.ink,
    marginBottom: space.md,
  },
  image: {
    width: '100%',
    height: 148,
    borderRadius: 18,
    marginBottom: space.md,
    backgroundColor: colors.bg,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.inkMuted,
  },
});

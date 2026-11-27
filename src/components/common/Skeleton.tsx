import React, { useEffect, useRef } from 'react';
import {
  Animated,
  DimensionValue,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { useAppTheme } from '../../theme/ThemeProvider';

export interface SkeletonProps {
  width?: DimensionValue;
  height?: number;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = 20,
  borderRadius,
  style,
}) => {
  const theme = useAppTheme();
  const opacityAnim = useRef(new Animated.Value(0.45)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacityAnim, {
          toValue: 0.9,
          duration: 750,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0.45,
          duration: 750,
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();
    return () => {
      animation.stop();
    };
  }, [opacityAnim]);

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius: borderRadius ?? theme.borderRadius.sm,
          backgroundColor: theme.colors.skeletonBase,
          opacity: opacityAnim,
        },
        style,
      ]}
    />
  );
};

export const HomeSkeleton: React.FC = () => {
  const theme = useAppTheme();

  return (
    <View
      testID="home-skeleton"
      style={{ padding: theme.spacing.md, gap: theme.spacing.lg }}>
      <Skeleton height={164} borderRadius={theme.borderRadius.lg} />
      <View style={styles.row}>
        <Skeleton
          width={86}
          height={38}
          borderRadius={theme.borderRadius.pill}
        />
        <Skeleton
          width={96}
          height={38}
          borderRadius={theme.borderRadius.pill}
        />
        <Skeleton
          width={86}
          height={38}
          borderRadius={theme.borderRadius.pill}
        />
        <Skeleton
          width={92}
          height={38}
          borderRadius={theme.borderRadius.pill}
        />
      </View>
      <View style={styles.grid}>
        <Skeleton
          width="48%"
          height={108}
          borderRadius={theme.borderRadius.md}
        />
        <Skeleton
          width="48%"
          height={108}
          borderRadius={theme.borderRadius.md}
        />
        <Skeleton
          width="48%"
          height={108}
          borderRadius={theme.borderRadius.md}
        />
        <Skeleton
          width="48%"
          height={108}
          borderRadius={theme.borderRadius.md}
        />
      </View>
      <View style={styles.row}>
        <Skeleton
          width={240}
          height={160}
          borderRadius={theme.borderRadius.lg}
        />
        <Skeleton
          width={240}
          height={160}
          borderRadius={theme.borderRadius.lg}
        />
      </View>
    </View>
  );
};

export const DoctorListSkeleton: React.FC = () => {
  const theme = useAppTheme();

  return (
    <View
      testID="doctor-list-skeleton"
      style={{ padding: theme.spacing.md, gap: theme.spacing.md }}>
      {[1, 2, 3, 4].map(item => (
        <View
          key={item}
          style={[
            styles.cardSkeleton,
            {
              padding: theme.spacing.md,
              borderRadius: theme.borderRadius.lg,
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
            },
          ]}>
          <View style={styles.row}>
            <Skeleton
              width={64}
              height={64}
              borderRadius={theme.borderRadius.md}
            />
            <View style={{ flex: 1, gap: theme.spacing.xs }}>
              <Skeleton width="70%" height={18} />
              <Skeleton width="45%" height={14} />
              <Skeleton width="60%" height={14} />
            </View>
          </View>
          <Skeleton
            width="100%"
            height={44}
            borderRadius={theme.borderRadius.md}
            style={{ marginTop: theme.spacing.sm }}
          />
        </View>
      ))}
    </View>
  );
};

export const PrescriptionListSkeleton: React.FC = () => {
  const theme = useAppTheme();

  return (
    <View
      testID="prescription-list-skeleton"
      style={{ padding: theme.spacing.md, gap: theme.spacing.md }}>
      {[1, 2, 3].map(item => (
        <Skeleton
          key={item}
          height={138}
          borderRadius={theme.borderRadius.lg}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  cardSkeleton: {
    borderWidth: 1,
  },
});

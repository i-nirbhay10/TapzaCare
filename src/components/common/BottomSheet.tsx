import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Modal,
  PanResponder,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppTheme } from '../../theme/ThemeProvider';
import { AppText } from './AppText';
import { Icon } from './Icon';

export interface BottomSheetProps {
  visible: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
  testID?: string;
}

const SHEET_DISMISS_OFFSET = 110;
const SHEET_HIDDEN_TRANSLATE_Y = 520;

export const BottomSheet: React.FC<BottomSheetProps> = ({
  visible,
  title,
  subtitle,
  onClose,
  children,
  testID = 'gesture-bottom-sheet',
}) => {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();
  const translateY = useRef(
    new Animated.Value(SHEET_HIDDEN_TRANSLATE_Y),
  ).current;

  useEffect(() => {
    if (visible) {
      translateY.setValue(SHEET_HIDDEN_TRANSLATE_Y);
      Animated.spring(translateY, {
        toValue: 0,
        damping: 22,
        stiffness: 210,
        mass: 0.9,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, translateY]);

  const animateClose = () => {
    Animated.timing(translateY, {
      toValue: SHEET_HIDDEN_TRANSLATE_Y,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      onClose();
    });
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) =>
        Math.abs(gestureState.dy) > 6 &&
        Math.abs(gestureState.dy) > Math.abs(gestureState.dx),
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dy > 0) {
          translateY.setValue(gestureState.dy);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dy > SHEET_DISMISS_OFFSET || gestureState.vy > 0.85) {
          animateClose();
        } else {
          Animated.spring(translateY, {
            toValue: 0,
            damping: 20,
            stiffness: 220,
            useNativeDriver: true,
          }).start();
        }
      },
    }),
  ).current;

  if (!visible) {
    return null;
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={animateClose}>
      <View style={styles.overlayContainer}>
        <Pressable
          testID={`${testID}-backdrop`}
          accessibilityRole="button"
          accessibilityLabel="Close bottom sheet"
          style={[styles.backdrop, { backgroundColor: theme.colors.overlay }]}
          onPress={animateClose}
        />

        <Animated.View
          testID={testID}
          style={[
            styles.sheet,
            theme.shadows.lg,
            {
              backgroundColor: theme.colors.surface,
              borderTopLeftRadius: theme.borderRadius.xl,
              borderTopRightRadius: theme.borderRadius.xl,
              paddingBottom: Math.max(insets.bottom, theme.spacing.lg),
              transform: [{ translateY }],
            },
          ]}>
          <View
            {...panResponder.panHandlers}
            style={[
              styles.dragZone,
              {
                paddingTop: theme.spacing.sm,
                paddingHorizontal: theme.spacing.lg,
                paddingBottom: theme.spacing.sm,
                borderBottomColor: theme.colors.border,
              },
            ]}>
            <View
              style={[
                styles.handleBar,
                {
                  backgroundColor: theme.colors.borderStrong,
                  borderRadius: theme.borderRadius.pill,
                  marginBottom: theme.spacing.sm,
                },
              ]}
            />
            <View style={styles.headerRow}>
              <View style={styles.headerTitles}>
                <AppText variant="h2">{title}</AppText>
                {subtitle ? (
                  <AppText
                    variant="bodySmall"
                    color="textSecondary"
                    style={{ marginTop: 2 }}>
                    {subtitle}
                  </AppText>
                ) : null}
              </View>
              <Pressable
                onPress={animateClose}
                accessibilityRole="button"
                accessibilityLabel="Dismiss"
                style={[
                  styles.closeBtn,
                  {
                    minWidth: theme.dimensions.minTouchTarget,
                    minHeight: theme.dimensions.minTouchTarget,
                    borderRadius: theme.borderRadius.pill,
                    backgroundColor: theme.colors.surfaceSubtle,
                  },
                ]}>
                <Icon
                  name="close"
                  size={20}
                  color={theme.colors.textSecondary}
                />
              </Pressable>
            </View>
          </View>

          <View style={{ paddingHorizontal: theme.spacing.lg }}>
            {children}
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlayContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  sheet: {
    maxHeight: '86%',
    width: '100%',
  },
  dragZone: {
    borderBottomWidth: 1,
  },
  handleBar: {
    width: 44,
    height: 5,
    alignSelf: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitles: {
    flex: 1,
    paddingRight: 12,
  },
  closeBtn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  ImageBackground,
  StyleSheet,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useAppTheme } from '../../theme/ThemeProvider';
import { SectionBackground } from '../../types/config.types';
import { parseCssLinearGradient } from '../../utils/configValidator';
import { AppText } from '../common/AppText';

export interface SectionContainerProps {
  sectionId: string;
  title?: string;
  subtitle?: string;
  background: SectionBackground;
  index?: number;
  headerRight?: React.ReactNode;
  invertHeaderText?: boolean;
  children: React.ReactNode;
}

export const SectionContainer: React.FC<SectionContainerProps> = React.memo(
  ({
    sectionId,
    title,
    subtitle,
    background,
    index = 0,
    headerRight,
    invertHeaderText = false,
    children,
  }) => {
    const theme = useAppTheme();
    const [imageError, setImageError] = useState(false);

    // Lightweight one-time entrance animation per section mount
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const translateYAnim = useRef(new Animated.Value(14)).current;
    const hasAnimatedRef = useRef(false);

    useEffect(() => {
      if (hasAnimatedRef.current) {
        return;
      }
      hasAnimatedRef.current = true;
      const delay = Math.min(index * 55, 220);

      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 280,
          delay,
          useNativeDriver: true,
        }),
        Animated.timing(translateYAnim, {
          toValue: 0,
          duration: 280,
          delay,
          useNativeDriver: true,
        }),
      ]).start();
    }, [fadeAnim, translateYAnim, index]);

    const useLightHeader =
      invertHeaderText || (background.kind === 'image' && !imageError);

    const renderSectionHeader = () => {
      if (!title) {
        return null;
      }

      return (
        <View
          style={[
            styles.headerRow,
            {
              paddingHorizontal: theme.spacing.md,
              marginBottom: theme.spacing.sm,
            },
          ]}>
          <View style={styles.headerTextCol}>
            <AppText
              variant="h2"
              color={useLightHeader ? 'textInverse' : 'textPrimary'}>
              {title}
            </AppText>
            {subtitle ? (
              <AppText
                variant="bodySmall"
                color={
                  useLightHeader ? 'rgba(255,255,255,0.88)' : 'textSecondary'
                }
                style={{ marginTop: 2 }}>
                {subtitle}
              </AppText>
            ) : null}
          </View>
          {headerRight}
        </View>
      );
    };

    const renderInnerContent = () => (
      <View
        style={{
          paddingVertical: theme.spacing.lg,
        }}>
        {renderSectionHeader()}
        {children}
      </View>
    );

    const renderBackgroundBand = () => {
      if (background.kind === 'gradient') {
        const parsed = parseCssLinearGradient(background.value, [
          theme.colors.surfaceSubtle,
          theme.colors.surface,
        ]);

        return (
          <LinearGradient
            testID={`section-bg-gradient-${sectionId}`}
            colors={parsed.colors}
            start={parsed.start}
            end={parsed.end}
            style={[
              styles.band,
              { borderBottomColor: theme.colors.border },
            ]}>
            {renderInnerContent()}
          </LinearGradient>
        );
      }

      if (background.kind === 'image' && !imageError) {
        return (
          <ImageBackground
            testID={`section-bg-image-${sectionId}`}
            source={{ uri: background.value }}
            onError={() => setImageError(true)}
            resizeMode="cover"
            style={[
              styles.band,
              {
                backgroundColor: theme.colors.primaryDark,
                borderBottomColor: theme.colors.border,
              },
            ]}>
            <View style={styles.imageOverlay}>{renderInnerContent()}</View>
          </ImageBackground>
        );
      }

      return (
        <View
          testID={`section-bg-color-${sectionId}`}
          style={[
            styles.band,
            {
              backgroundColor:
                background.kind === 'color'
                  ? background.value
                  : theme.colors.surfaceSubtle,
              borderBottomColor: theme.colors.border,
            },
          ]}>
          {renderInnerContent()}
        </View>
      );
    };

    return (
      <Animated.View
        testID={`section-container-${sectionId}`}
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: translateYAnim }],
        }}>
        {renderBackgroundBand()}
      </Animated.View>
    );
  },
);

const styles = StyleSheet.create({
  band: {
    width: '100%',
    borderBottomWidth: 1,
    overflow: 'hidden',
  },
  imageOverlay: {
    backgroundColor: 'rgba(15, 23, 42, 0.72)',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  headerTextCol: {
    flex: 1,
    paddingRight: 8,
  },
});

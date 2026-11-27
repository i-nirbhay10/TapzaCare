import React from 'react';
import {
  StyleProp,
  Text,
  TextProps,
  TextStyle,
} from 'react-native';
import { TypographyVariant } from '../../constants/typography';
import { ThemeColors } from '../../theme/colors';
import { useAppTheme } from '../../theme/ThemeProvider';

export interface AppTextProps extends TextProps {
  variant?: TypographyVariant;
  color?: keyof ThemeColors | string;
  align?: TextStyle['textAlign'];
  weight?: TextStyle['fontWeight'];
  style?: StyleProp<TextStyle>;
  children: React.ReactNode;
}

export const AppText: React.FC<AppTextProps> = ({
  variant = 'body',
  color = 'textPrimary',
  align,
  weight,
  style,
  children,
  allowFontScaling = true,
  maxFontSizeMultiplier = 1.18,
  ...rest
}) => {
  const theme = useAppTheme();
  const variantStyle = theme.typography[variant];
  const resolvedColor =
    color in theme.colors
      ? theme.colors[color as keyof ThemeColors]
      : color;

  // Map overly heavy '700' weight calls to refined '600' semi-bold
  const normalizedWeight = weight === '700' ? '600' : weight;

  return (
    <Text
      allowFontScaling={allowFontScaling}
      maxFontSizeMultiplier={maxFontSizeMultiplier}
      style={[
        variantStyle,
        { color: resolvedColor },
        align ? { textAlign: align } : null,
        normalizedWeight ? { fontWeight: normalizedWeight } : null,
        style,
      ]}
      {...rest}>
      {children}
    </Text>
  );
};

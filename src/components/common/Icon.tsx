import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { useAppTheme } from '../../theme/ThemeProvider';

export type IconName =
  | 'home'
  | 'calendar'
  | 'prescription'
  | 'user'
  | 'stethoscope'
  | 'lab'
  | 'pharmacy'
  | 'vaccine'
  | 'dental'
  | 'package'
  | 'bell'
  | 'family'
  | 'location'
  | 'search'
  | 'chevron-right'
  | 'chevron-left'
  | 'check'
  | 'clock'
  | 'sun'
  | 'sunset'
  | 'moon'
  | 'alert'
  | 'shield'
  | 'sparkles'
  | 'settings'
  | 'refresh'
  | 'wifi-off'
  | 'star'
  | 'close'
  | 'heart'
  | 'pill';

export interface IconProps {
  name: IconName | string;
  size?: number;
  color?: string;
  style?: ViewStyle;
}

export const Icon: React.FC<IconProps> = ({
  name,
  size = 22,
  color,
  style,
}) => {
  const theme = useAppTheme();
  const strokeColor = color ?? theme.colors.primary;

  const renderPaths = () => {
    switch (name) {
      case 'home':
        return (
          <Path
            d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.5z"
            stroke={strokeColor}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        );
      case 'calendar':
        return (
          <>
            <Rect
              x="3"
              y="5"
              width="18"
              height="16"
              rx="2.5"
              stroke={strokeColor}
              strokeWidth={2}
              fill="none"
            />
            <Path
              d="M16 3v4M8 3v4M3 10h18"
              stroke={strokeColor}
              strokeWidth={2}
              strokeLinecap="round"
            />
          </>
        );
      case 'prescription':
      case 'pill':
        return (
          <>
            <Rect
              x="4"
              y="3"
              width="16"
              height="18"
              rx="2.5"
              stroke={strokeColor}
              strokeWidth={2}
              fill="none"
            />
            <Path
              d="M9 8h6M9 12h6M9 16h4"
              stroke={strokeColor}
              strokeWidth={2}
              strokeLinecap="round"
            />
          </>
        );
      case 'user':
        return (
          <>
            <Circle
              cx="12"
              cy="8"
              r="4"
              stroke={strokeColor}
              strokeWidth={2}
              fill="none"
            />
            <Path
              d="M4 20c0-3.8 3.6-6.5 8-6.5s8 2.7 8 6.5"
              stroke={strokeColor}
              strokeWidth={2}
              strokeLinecap="round"
              fill="none"
            />
          </>
        );
      case 'stethoscope':
        return (
          <>
            <Path
              d="M6 4v5a5 5 0 0 0 10 0V4M4 4h4M14 4h4M11 14v3a4 4 0 0 0 8 0v-2"
              stroke={strokeColor}
              strokeWidth={2}
              strokeLinecap="round"
              fill="none"
            />
            <Circle
              cx="19"
              cy="13"
              r="2"
              stroke={strokeColor}
              strokeWidth={2}
              fill="none"
            />
          </>
        );
      case 'lab':
        return (
          <Path
            d="M9 3h6M10 3v6.5L5.2 18A2 2 0 0 0 7 21h10a2 2 0 0 0 1.8-3L14 9.5V3"
            stroke={strokeColor}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        );
      case 'pharmacy':
        return (
          <>
            <Rect
              x="3"
              y="6"
              width="18"
              height="14"
              rx="3"
              stroke={strokeColor}
              strokeWidth={2}
              fill="none"
            />
            <Path
              d="M12 10v6M9 13h6"
              stroke={strokeColor}
              strokeWidth={2.2}
              strokeLinecap="round"
            />
          </>
        );
      case 'vaccine':
        return (
          <Path
            d="M18 3l3 3M19.5 4.5L16 8M13 5l6 6-9 9H4v-6l9-9zM4 20l-1 1"
            stroke={strokeColor}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        );
      case 'dental':
      case 'heart':
        return (
          <Path
            d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 3.1c0 5.6-7.5 10.2-7.5 10.2z"
            stroke={strokeColor}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        );
      case 'package':
      case 'shield':
        return (
          <Path
            d="M12 3l7 3.5v5.5c0 4.6-3 8.5-7 9.8-4-1.3-7-5.2-7-9.8V6.5L12 3zm0 5.5v6M9 11.5h6"
            stroke={strokeColor}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        );
      case 'bell':
        return (
          <Path
            d="M18 9A6 6 0 0 0 6 9c0 6-2.5 7.5-2.5 7.5h17S18 15 18 9zm-4.3 11a2 2 0 0 1-3.4 0"
            stroke={strokeColor}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        );
      case 'family':
        return (
          <>
            <Circle
              cx="9"
              cy="8"
              r="3.2"
              stroke={strokeColor}
              strokeWidth={2}
              fill="none"
            />
            <Circle
              cx="16.5"
              cy="9.5"
              r="2.4"
              stroke={strokeColor}
              strokeWidth={1.8}
              fill="none"
            />
            <Path
              d="M3 19.5c0-3.1 2.7-5.2 6-5.2s6 2.1 6 5.2M14.5 19.5c.3-2.1 2-3.7 4.3-3.7 1.3 0 2.2.5 2.7 1.3"
              stroke={strokeColor}
              strokeWidth={2}
              strokeLinecap="round"
              fill="none"
            />
          </>
        );
      case 'location':
        return (
          <>
            <Path
              d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"
              stroke={strokeColor}
              strokeWidth={2}
              strokeLinejoin="round"
              fill="none"
            />
            <Circle
              cx="12"
              cy="9.5"
              r="2.3"
              stroke={strokeColor}
              strokeWidth={2}
              fill="none"
            />
          </>
        );
      case 'search':
        return (
          <>
            <Circle
              cx="11"
              cy="11"
              r="6.5"
              stroke={strokeColor}
              strokeWidth={2}
              fill="none"
            />
            <Path
              d="M16 16l4.5 4.5"
              stroke={strokeColor}
              strokeWidth={2}
              strokeLinecap="round"
            />
          </>
        );
      case 'chevron-right':
        return (
          <Path
            d="M9 6l6 6-6 6"
            stroke={strokeColor}
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        );
      case 'chevron-left':
        return (
          <Path
            d="M15 6l-6 6 6 6"
            stroke={strokeColor}
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        );
      case 'check':
        return (
          <Path
            d="M5 12.5l4.5 4.5L19 7.5"
            stroke={strokeColor}
            strokeWidth={2.4}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        );
      case 'clock':
        return (
          <>
            <Circle
              cx="12"
              cy="12"
              r="8.5"
              stroke={strokeColor}
              strokeWidth={2}
              fill="none"
            />
            <Path
              d="M12 7.5V12l3 2"
              stroke={strokeColor}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </>
        );
      case 'sun':
        return (
          <>
            <Circle
              cx="12"
              cy="12"
              r="4"
              stroke={strokeColor}
              strokeWidth={2}
              fill="none"
            />
            <Path
              d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"
              stroke={strokeColor}
              strokeWidth={2}
              strokeLinecap="round"
            />
          </>
        );
      case 'sunset':
        return (
          <Path
            d="M17 16a5 5 0 0 0-10 0M3 16h18M5 20h14M12 5v3M5.6 8.6l1.5 1.5M18.4 8.6l-1.5 1.5"
            stroke={strokeColor}
            strokeWidth={2}
            strokeLinecap="round"
            fill="none"
          />
        );
      case 'moon':
        return (
          <Path
            d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"
            stroke={strokeColor}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        );
      case 'alert':
        return (
          <>
            <Path
              d="M12 3.5L2.8 19.5h18.4L12 3.5z"
              stroke={strokeColor}
              strokeWidth={2}
              strokeLinejoin="round"
              fill="none"
            />
            <Path
              d="M12 9.5v4.5M12 17h.01"
              stroke={strokeColor}
              strokeWidth={2.2}
              strokeLinecap="round"
            />
          </>
        );
      case 'sparkles':
        return (
          <Path
            d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3z"
            stroke={strokeColor}
            strokeWidth={2}
            strokeLinejoin="round"
            fill="none"
          />
        );
      case 'settings':
        return (
          <>
            <Circle
              cx="12"
              cy="12"
              r="3.2"
              stroke={strokeColor}
              strokeWidth={2}
              fill="none"
            />
            <Path
              d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6"
              stroke={strokeColor}
              strokeWidth={2}
              strokeLinecap="round"
            />
          </>
        );
      case 'refresh':
        return (
          <Path
            d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"
            stroke={strokeColor}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        );
      case 'wifi-off':
        return (
          <Path
            d="M2 8.8a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M3 3l18 18"
            stroke={strokeColor}
            strokeWidth={2}
            strokeLinecap="round"
            fill="none"
          />
        );
      case 'star':
        return (
          <Path
            d="M12 3.5l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8L12 3.5z"
            stroke={strokeColor}
            strokeWidth={2}
            strokeLinejoin="round"
            fill={strokeColor}
          />
        );
      case 'close':
        return (
          <Path
            d="M6 6l12 12M18 6L6 18"
            stroke={strokeColor}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
        );
      default:
        return (
          <Circle
            cx="12"
            cy="12"
            r="7"
            stroke={strokeColor}
            strokeWidth={2}
            fill="none"
          />
        );
    }
  };

  return (
    <View style={[styles.container, { width: size, height: size }, style]}>
      <Svg width={size} height={size} viewBox="0 0 24 24">
        {renderPaths()}
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useAppTheme } from '../../theme/ThemeProvider';
import { AppText } from './AppText';

export interface LoadingIndicatorProps {
  label?: string;
}

export const LoadingIndicator: React.FC<LoadingIndicatorProps> = ({
  label,
}) => {
  const theme = useAppTheme();

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={label ?? 'Loading'}
      style={[styles.container, { padding: theme.spacing.xl }]}>
      <ActivityIndicator size="large" color={theme.colors.primary} />
      {label ? (
        <AppText
          variant="body"
          color="textSecondary"
          style={{ marginTop: theme.spacing.sm }}>
          {label}
        </AppText>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

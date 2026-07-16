import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { tokens } from './tokens';

export type NotificationsScreenVariant = 'grouped-by-date' | 'flat';

interface NotificationsScreenProps {
  style?: ViewStyle;
  children?: React.ReactNode;
  variant?: NotificationsScreenVariant;
}

export const NotificationsScreen: React.FC<NotificationsScreenProps> = ({ style, children, variant = 'grouped-by-date' }) => {
  return (
    <View 
      style={[styles.container, style]} 
      accessibilityRole="none"
    >
      <Text style={styles.text}>NotificationsScreen Component</Text>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: tokens.spacing.md,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.colors.surface,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: tokens.typography.body.fontSize,
    color: tokens.colors.text,
  },
});

import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { tokens } from './tokens';

export type DividerVariant = 'horizontal' | 'vertical';

interface DividerProps {
  style?: ViewStyle;
  children?: React.ReactNode;
  variant?: DividerVariant;
}

export const Divider: React.FC<DividerProps> = ({ style, children, variant = 'horizontal' }) => {
  return (
    <View 
      style={[styles.container, style]} 
      accessibilityRole="none"
    >
      <Text style={styles.text}>Divider Component</Text>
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

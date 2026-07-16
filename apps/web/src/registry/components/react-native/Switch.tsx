import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { tokens } from './tokens';

export type SwitchVariant = 'default' | 'disabled';

interface SwitchProps {
  style?: ViewStyle;
  children?: React.ReactNode;
  variant?: SwitchVariant;
}

export const Switch: React.FC<SwitchProps> = ({ style, children, variant = 'default' }) => {
  return (
    <View 
      style={[styles.container, style]} 
      accessibilityRole="switch"
    >
      <Text style={styles.text}>Switch Component</Text>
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

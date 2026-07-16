import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { tokens } from './tokens';

export type RatingVariant = 'display-only' | 'interactive';

interface RatingProps {
  style?: ViewStyle;
  children?: React.ReactNode;
  variant?: RatingVariant;
}

export const Rating: React.FC<RatingProps> = ({ style, children, variant = 'display-only' }) => {
  return (
    <View 
      style={[styles.container, style]} 
      accessibilityRole="adjustable"
    >
      <Text style={styles.text}>Rating Component</Text>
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

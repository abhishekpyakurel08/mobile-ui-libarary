import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { tokens } from './tokens';

export type OnboardingScreenVariant = '3-slide' | 'with-skip';

interface OnboardingScreenProps {
  style?: ViewStyle;
  children?: React.ReactNode;
  variant?: OnboardingScreenVariant;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ style, children, variant = '3-slide' }) => {
  return (
    <View 
      style={[styles.container, style]} 
      accessibilityRole="none"
    >
      <Text style={styles.text}>OnboardingScreen Component</Text>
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

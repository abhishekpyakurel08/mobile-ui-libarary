import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { tokens } from './tokens';

export type NavigationVariant = 'tab-bar' | 'drawer' | 'bottom-nav';

interface NavigationProps {
  style?: ViewStyle;
  children?: React.ReactNode;
  variant?: NavigationVariant;
}

export const Navigation: React.FC<NavigationProps> = ({ style, children, variant = 'tab-bar' }) => {
  return (
    <View 
      style={[styles.container, style]} 
      accessibilityRole="none"
    >
      <Text style={styles.text}>Navigation Component</Text>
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

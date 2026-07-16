import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { tokens } from './tokens';

export type DashboardBankingVariant = 'single-account' | 'multi-account';

interface DashboardBankingProps {
  style?: ViewStyle;
  children?: React.ReactNode;
  variant?: DashboardBankingVariant;
}

export const DashboardBanking: React.FC<DashboardBankingProps> = ({ style, children, variant = 'single-account' }) => {
  return (
    <View 
      style={[styles.container, style]} 
      accessibilityRole="none"
    >
      <Text style={styles.text}>DashboardBanking Component</Text>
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

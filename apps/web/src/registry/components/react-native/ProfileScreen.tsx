import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { tokens } from './tokens';

export type ProfileScreenVariant = 'view-mode' | 'edit-mode';

interface ProfileScreenProps {
  style?: ViewStyle;
  children?: React.ReactNode;
  variant?: ProfileScreenVariant;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ style, children, variant = 'view-mode' }) => {
  return (
    <View 
      style={[styles.container, style]} 
      accessibilityRole="none"
    >
      <Text style={styles.text}>ProfileScreen Component</Text>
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

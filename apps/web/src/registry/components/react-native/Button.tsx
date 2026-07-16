import React from 'react';
import { StyleSheet, Text, TouchableOpacity, ViewStyle, TextStyle } from 'react-native';
import { tokens } from './tokens';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  style,
  textStyle,
}) => {
  const getVariantStyles = (): ViewStyle => {
    if (disabled) {
      return {
        backgroundColor: tokens.colors.border,
        borderColor: tokens.colors.border,
      };
    }
    switch (variant) {
      case 'secondary':
        return {
          backgroundColor: tokens.colors.surface,
          borderWidth: 1,
          borderColor: tokens.colors.border,
        };
      case 'ghost':
        return {
          backgroundColor: 'transparent',
        };
      case 'destructive':
        return {
          backgroundColor: tokens.colors.danger,
        };
      case 'primary':
      default:
        return {
          backgroundColor: tokens.colors.primary,
        };
    }
  };

  const getTextStyle = (): TextStyle => {
    if (disabled) {
      return { color: tokens.colors.textMuted };
    }
    switch (variant) {
      case 'secondary':
        return { color: tokens.colors.text };
      case 'ghost':
        return { color: tokens.colors.primary };
      case 'destructive':
        return { color: '#ffffff' };
      case 'primary':
      default:
        return { color: '#ffffff' };
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[styles.base, getVariantStyles(), style]}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
    >
      <Text style={[styles.text, getTextStyle(), textStyle]}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    paddingHorizontal: tokens.spacing.md,
    paddingVertical: tokens.spacing.sm + 4,
    borderRadius: tokens.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    minHeight: 44,
  },
  text: {
    fontSize: tokens.typography.label.fontSize,
    fontWeight: tokens.typography.label.fontWeight as any,
    textAlign: 'center',
  },
});

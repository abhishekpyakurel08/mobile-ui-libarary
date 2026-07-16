import React from 'react';
import { StyleSheet, TextInput, View, Text, ViewStyle, TextStyle } from 'react-native';
import { tokens } from './tokens';

interface InputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  secureTextEntry?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  inputStyle?: TextStyle;
}

export const Input: React.FC<InputProps> = ({
  value,
  onChangeText,
  placeholder,
  label,
  error,
  secureTextEntry,
  disabled = false,
  style,
  inputStyle,
}) => {
  return (
    <View style={[styles.container, style]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={tokens.colors.textMuted}
        secureTextEntry={secureTextEntry}
        editable={!disabled}
        style={[
          styles.input,
          error ? styles.inputError : null,
          disabled ? styles.inputDisabled : null,
          inputStyle,
        ]}
        accessibilityRole="text"
      />
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: tokens.spacing.md,
  },
  label: {
    fontSize: tokens.typography.caption.fontSize,
    fontWeight: tokens.typography.label.fontWeight as any,
    color: tokens.colors.text,
    marginBottom: tokens.spacing.xs,
  },
  input: {
    height: 44,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radius.sm,
    paddingHorizontal: tokens.spacing.sm,
    backgroundColor: tokens.colors.surface,
    color: tokens.colors.text,
    fontSize: tokens.typography.body.fontSize,
  },
  inputError: {
    borderColor: tokens.colors.danger,
  },
  inputDisabled: {
    backgroundColor: tokens.colors.border,
    color: tokens.colors.textMuted,
  },
  errorText: {
    fontSize: tokens.typography.caption.fontSize,
    color: tokens.colors.danger,
    marginTop: tokens.spacing.xs,
  },
});

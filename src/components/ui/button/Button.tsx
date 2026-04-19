import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  ActivityIndicator,
} from 'react-native';

type ButtonVariant = 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
type ButtonSize = 'default' | 'sm' | 'lg' | 'icon';

const variantStyles: Record<ButtonVariant, { bg: string; text: string; border: string }> = {
  default: { bg: '#6366f1', text: '#ffffff', border: 'transparent' },
  destructive: { bg: '#dc2626', text: '#ffffff', border: 'transparent' },
  outline: { bg: 'transparent', text: '#374151', border: '#d1d5db' },
  secondary: { bg: '#f3f4f6', text: '#374151', border: 'transparent' },
  ghost: { bg: 'transparent', text: '#374151', border: 'transparent' },
  link: { bg: 'transparent', text: '#6366f1', border: 'transparent' },
};

const sizeStyles: Record<ButtonSize, ViewStyle> = {
  default: { paddingVertical: 10, paddingHorizontal: 16 },
  sm: { paddingVertical: 6, paddingHorizontal: 12 },
  lg: { paddingVertical: 14, paddingHorizontal: 24 },
  icon: { paddingVertical: 8, paddingHorizontal: 8 },
};

interface ButtonProps extends React.ComponentProps<typeof TouchableOpacity> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

export function Button({
  variant = 'default',
  size = 'default',
  loading,
  disabled,
  children,
  style,
  ...props
}: ButtonProps) {
  const vs = variantStyles[variant];

  return (
    <TouchableOpacity
      style={[
        styles.base,
        { backgroundColor: vs.bg, borderColor: vs.border },
        sizeStyles[size],
        (disabled || loading) && styles.disabled,
        style,
      ]}
      disabled={disabled || loading}
      activeOpacity={0.7}
      {...props}
    >
      {loading ? (
        <ActivityIndicator size="small" color={vs.text} />
      ) : (
        <Text style={[styles.text, { color: vs.text }]}>{children}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    borderWidth: 1,
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
  },
  disabled: {
    opacity: 0.5,
  },
});

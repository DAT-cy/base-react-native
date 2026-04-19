import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';

export function Card({ style, children }: { style?: ViewStyle; children?: React.ReactNode }) {
  return <View style={[styles.card, style]}>{children}</View>;
}
export function CardHeader({ style, children }: { style?: ViewStyle; children?: React.ReactNode }) {
  return <View style={[styles.header, style]}>{children}</View>;
}
export function CardTitle({ children }: { children?: React.ReactNode }) {
  return <Text style={styles.title}>{children}</Text>;
}
export function CardDescription({ children }: { children?: React.ReactNode }) {
  return <Text style={styles.description}>{children}</Text>;
}
export function CardContent({ style, children }: { style?: ViewStyle; children?: React.ReactNode }) {
  return <View style={[styles.content, style]}>{children}</View>;
}
export function CardFooter({ style, children }: { style?: ViewStyle; children?: React.ReactNode }) {
  return <View style={[styles.footer, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: { borderRadius: 8, backgroundColor: '#fff', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 2, borderWidth: 1, borderColor: '#e5e7eb' },
  header: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  title: { fontSize: 18, fontWeight: '600', color: '#111827' },
  description: { fontSize: 14, color: '#6b7280', marginTop: 4 },
  content: { padding: 16 },
  footer: { padding: 16, borderTopWidth: 1, borderTopColor: '#f3f4f6', flexDirection: 'row' },
});

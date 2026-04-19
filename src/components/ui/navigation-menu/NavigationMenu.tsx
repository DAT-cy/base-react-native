import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function NavigationMenu({ children }: { children: React.ReactNode }) {
  return <View style={styles.root}>{children}</View>;
}
export function NavigationMenuList({ children }: { children: React.ReactNode }) {
  return <View style={styles.list}>{children}</View>;
}
export function NavigationMenuItem({ children }: { children: React.ReactNode }) {
  return <View>{children}</View>;
}
export function NavigationMenuLink({ children, href }: { children: React.ReactNode; href?: string }) {
  return <Text style={styles.link}>{children}</Text>;
}
export function NavigationMenuTrigger() { return null; }
export function NavigationMenuContent() { return null; }
export function NavigationMenuIndicator() { return null; }
export function NavigationMenuViewport() { return null; }

const styles = StyleSheet.create({
  root: {},
  list: { flexDirection: 'row', gap: 4 },
  link: { fontSize: 14, fontWeight: '500', color: '#374151', paddingVertical: 8, paddingHorizontal: 12 },
});

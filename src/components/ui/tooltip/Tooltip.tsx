import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export function Tooltip({ children }: { children: React.ReactNode }) {
  return <View>{children}</View>;
}

export function TooltipTrigger({ children, onPress }: { children: React.ReactNode; onPress: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      {children}
    </TouchableOpacity>
  );
}

export function TooltipContent({ children }: { children: React.ReactNode }) {
  return (
    <View style={styles.content}>
      <Text style={styles.contentText}>{children}</Text>
    </View>
  );
}

export function TooltipProvider({ children }: { children: React.ReactNode }) {
  return <View>{children}</View>;
}

const styles = StyleSheet.create({
  content: { backgroundColor: '#1f2937', borderRadius: 6, paddingVertical: 8, paddingHorizontal: 12, marginTop: 4 },
  contentText: { color: '#fff', fontSize: 13 },
});

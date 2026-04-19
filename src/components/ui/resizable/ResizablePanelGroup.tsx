import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';

export function ResizablePanelGroup({ direction = 'horizontal', children, style }: { direction?: 'horizontal' | 'vertical'; children: React.ReactNode; style?: ViewStyle }) {
  return (
    <View style={[styles.group, direction === 'vertical' && styles.vertical, style]}>
      {children}
    </View>
  );
}

export function ResizableHandle({ withHandle }: { withHandle?: boolean }) {
  return (
    <View style={[styles.handle, withHandle && styles.handleWithHandle]}>
      {withHandle && <View style={styles.handleBar} />}
    </View>
  );
}

const styles = StyleSheet.create({
  group: { flexDirection: 'row' },
  vertical: { flexDirection: 'column' },
  handle: { backgroundColor: '#e5e7eb', flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  handleWithHandle: { backgroundColor: 'transparent' },
  handleBar: { width: 4, height: 24, backgroundColor: '#d1d5db', borderRadius: 2 },
});

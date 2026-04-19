import React, { useState } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, FlatList, TouchableWithoutFeedback } from 'react-native';

export function Select({ value, onValueChange, children }: { value?: string; onValueChange?: (v: string) => void; children: React.ReactNode }) {
  return <>{children}</>;
}

export function SelectTrigger({ children, onPress, style }: { children: React.ReactNode; onPress: () => void; style?: any }) {
  return (
    <TouchableOpacity style={[styles.trigger, style]} onPress={onPress} activeOpacity={0.7}>
      <Text style={styles.triggerText}>{children}</Text>
      <Text style={styles.chevron}>▼</Text>
    </TouchableOpacity>
  );
}

export function SelectValue({ placeholder, value }: { placeholder?: string; value?: string }) {
  return <Text style={styles.valueText}>{value || placeholder}</Text>;
}

export function SelectContent({ visible, onClose, children }: { visible: boolean; onClose: () => void; children: React.ReactNode }) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.content}>{children}</View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

export function SelectItem({ value, children, onPress }: { value: string; children: React.ReactNode; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.item} onPress={onPress} activeOpacity={0.7}>
      <Text style={styles.itemText}>{children}</Text>
    </TouchableOpacity>
  );
}

export function SelectLabel({ children }: { children: React.ReactNode }) {
  return <Text style={styles.selectLabel}>{children}</Text>;
}
export function SelectGroup({ children }: { children: React.ReactNode }) {
  return <View>{children}</View>;
}
export function SelectSeparator() {
  return <View style={styles.separator} />;
}
export function SelectItemText({ children }: { children: React.ReactNode }) {
  return <Text>{children}</Text>;
}
export function SelectScrollDownButton() { return null; }
export function SelectScrollUpButton() { return null; }

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  content: { backgroundColor: '#fff', borderTopLeftRadius: 16, borderTopRightRadius: 16, paddingBottom: 32, maxHeight: '60%' },
  trigger: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderColor: '#d1d5db', borderRadius: 6, paddingVertical: 8, paddingHorizontal: 12, backgroundColor: '#fff' },
  triggerText: { fontSize: 14, color: '#111827' },
  chevron: { fontSize: 10, color: '#6b7280', marginLeft: 8 },
  valueText: { fontSize: 14, color: '#111827' },
  item: { paddingVertical: 12, paddingHorizontal: 16 },
  itemText: { fontSize: 14, color: '#111827' },
  selectLabel: { fontSize: 12, fontWeight: '600', color: '#6b7280', paddingVertical: 8, paddingHorizontal: 16 },
  separator: { height: 1, backgroundColor: '#e5e7eb' },
});

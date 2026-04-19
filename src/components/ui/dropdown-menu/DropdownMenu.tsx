import React, { useState } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, TouchableWithoutFeedback } from 'react-native';

export function DropdownMenu({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export function DropdownMenuTrigger({ children, onPress }: { children: React.ReactNode; onPress: () => void }) {
  return <TouchableOpacity onPress={onPress}>{children}</TouchableOpacity>;
}

export function DropdownMenuContent({
  visible,
  onClose,
  children,
}: {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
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

export function DropdownMenuItem({ children, onPress }: { children: React.ReactNode; onPress?: () => void }) {
  return (
    <TouchableOpacity style={styles.item} onPress={onPress} activeOpacity={0.7}>
      <Text style={styles.itemText}>{children}</Text>
    </TouchableOpacity>
  );
}

export function DropdownMenuLabel({ children }: { children: React.ReactNode }) {
  return <Text style={styles.label}>{children}</Text>;
}
export function DropdownMenuSeparator() {
  return <View style={styles.separator} />;
}
export function DropdownMenuGroup({ children }: { children: React.ReactNode }) {
  return <View>{children}</View>;
}
export function DropdownMenuCheckboxItem() { return null; }
export function DropdownMenuRadioGroup() { return null; }
export function DropdownMenuRadioItem() { return null; }
export function DropdownMenuShortcut() { return null; }
export function DropdownMenuSub() { return null; }
export function DropdownMenuSubContent() { return null; }
export function DropdownMenuSubTrigger() { return null; }

const styles = StyleSheet.create({
  overlay: { flex: 1 },
  content: { position: 'absolute', top: 100, left: 16, backgroundColor: '#fff', borderRadius: 8, borderWidth: 1, borderColor: '#e5e7eb', paddingVertical: 6, paddingHorizontal: 4, minWidth: 180, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },
  item: { paddingVertical: 8, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center' },
  itemText: { fontSize: 14, color: '#111827' },
  label: { fontSize: 12, fontWeight: '600', color: '#6b7280', paddingVertical: 4, paddingHorizontal: 12, textTransform: 'uppercase' },
  separator: { height: 1, backgroundColor: '#e5e7eb', marginVertical: 4 },
});

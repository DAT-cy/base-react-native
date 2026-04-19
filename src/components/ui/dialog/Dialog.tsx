import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TouchableWithoutFeedback,
  ScrollView,
} from 'react-native';

export function Dialog({ visible, onClose, children }: { visible: boolean; onClose: () => void; children: React.ReactNode }) {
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
export function DialogContent({ children, style }: { children?: React.ReactNode; style?: any }) {
  return <View style={[styles.dialogContent, style]}>{children}</View>;
}
export function DialogHeader({ children }: { children?: React.ReactNode }) {
  return <View style={styles.dialogHeader}>{children}</View>;
}
export function DialogTitle({ children }: { children?: React.ReactNode }) {
  return <Text style={styles.dialogTitle}>{children}</Text>;
}
export function DialogDescription({ children }: { children?: React.ReactNode }) {
  return <Text style={styles.dialogDescription}>{children}</Text>;
}
export function DialogFooter({ children }: { children?: React.ReactNode }) {
  return <View style={styles.dialogFooter}>{children}</View>;
}
export function DialogClose({ onClose }: { onClose: () => void }) {
  return (
    <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
      <Text style={styles.closeText}>✕</Text>
    </TouchableOpacity>
  );
}
export function DialogTrigger({ children, onPress }: { children: React.ReactNode; onPress: () => void }) {
  return <TouchableOpacity onPress={onPress}>{children}</TouchableOpacity>;
}
export function DialogScrollContent({ children }: { children?: React.ReactNode }) {
  return <ScrollView style={styles.dialogContent}>{children}</ScrollView>;
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center', padding: 16 },
  content: { backgroundColor: '#fff', borderRadius: 12, width: '100%', maxWidth: 480 },
  dialogContent: { padding: 24 },
  dialogHeader: { marginBottom: 16 },
  dialogTitle: { fontSize: 18, fontWeight: '600', color: '#111827' },
  dialogDescription: { fontSize: 14, color: '#6b7280', marginTop: 4 },
  dialogFooter: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8, marginTop: 24 },
  closeBtn: { position: 'absolute', right: 16, top: 16 },
  closeText: { fontSize: 18, color: '#6b7280' },
});

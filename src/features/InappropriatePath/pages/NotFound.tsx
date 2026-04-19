import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { navigationService } from '@/routes';

export default function NotFoundPage() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.root, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.errorCode}>404</Text>
          <Text style={styles.title}>Oops! Page not found</Text>
          <Text style={styles.description}>
            Oops! The page you are looking for does not exist. It might have been moved or deleted.
          </Text>
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.button, styles.homeButton]}
              onPress={() => navigationService.replace('Home')}
              activeOpacity={0.8}
            >
              <Text style={styles.homeButtonText}>HOME</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.contactButton]}
              onPress={() => {}}
              activeOpacity={0.8}
            >
              <Text style={styles.contactButtonText}>Contact Us</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#f3f4f6' },
  container: { flex: 1, justifyContent: 'center', padding: 32 },
  card: {
    backgroundColor: '#fff', borderRadius: 16, padding: 32,
    alignItems: 'center',
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, elevation: 3,
  },
  errorCode: { fontSize: 72, fontWeight: '900', color: '#a78bfa', marginBottom: 16 },
  title: { fontSize: 24, fontWeight: '600', color: '#111827', marginBottom: 16, textAlign: 'center' },
  description: { fontSize: 16, color: '#6b7280', textAlign: 'center', lineHeight: 24, marginBottom: 32 },
  buttonRow: { flexDirection: 'row', gap: 12 },
  button: { paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8 },
  homeButton: { backgroundColor: '#6366f1' },
  homeButtonText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  contactButton: { backgroundColor: '#ef4444' },
  contactButtonText: { color: '#fff', fontWeight: '700', fontSize: 14 },
});

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';

export default function DefaultLayout() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          {/* Header content goes here */}
        </View>
      </View>
      {/* Main content */}
      <View style={styles.content}>
        <Stack.Screen options={{ headerShown: false }} />
        {/* Stack children rendered here */}
      </View>
      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.footerContent}>
          {/* Footer content goes here */}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  header: { backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#e5e7eb', paddingTop: 48, paddingBottom: 8, paddingHorizontal: 16 },
  headerContent: { alignItems: 'center' },
  content: { flex: 1 },
  footer: { backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#e5e7eb', paddingBottom: 24, paddingTop: 8 },
  footerContent: { alignItems: 'center' },
});

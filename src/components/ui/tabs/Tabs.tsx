import React, { useState, createContext, useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';

export function Tabs({ defaultValue, children, style }: { defaultValue?: string; children: React.ReactNode; style?: ViewStyle }) {
  const [activeTab, setActiveTab] = useState(defaultValue ?? '');
  return (
    <View style={style}>
      <TabsContext.Provider value={{ activeTab, setActiveTab }}>
        {children}
      </TabsContext.Provider>
    </View>
  );
}

// Simple context (inline for simplicity)
const TabsContext = createContext<{ activeTab: string; setActiveTab: (v: string) => void }>({
  activeTab: '',
  setActiveTab: () => {},
});

export function TabsList({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.tabsList, style]}>{children}</View>;
}

export function TabsTrigger({
  value,
  children,
  style,
}: {
  value: string;
  children: React.ReactNode;
  style?: ViewStyle;
}) {
  const { activeTab, setActiveTab } = useContext(TabsContext);
  const isActive = activeTab === value;
  return (
    <TouchableOpacity
      style={[styles.tabTrigger, isActive && styles.tabTriggerActive, style]}
      onPress={() => setActiveTab(value)}
      activeOpacity={0.7}
    >
      <Text style={[styles.tabTriggerText, isActive && styles.tabTriggerTextActive]}>{children}</Text>
    </TouchableOpacity>
  );
}

export function TabsContent({
  value,
  children,
  style,
}: {
  value: string;
  children: React.ReactNode;
  style?: ViewStyle;
}) {
  const { activeTab } = useContext(TabsContext);
  if (activeTab !== value) return null;
  return <View style={[styles.tabContent, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  tabsList: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#e5e7eb', gap: 0 },
  tabTrigger: { paddingVertical: 10, paddingHorizontal: 16, borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabTriggerActive: { borderBottomColor: '#222.2 47.4% 11.2%' },
  tabTriggerText: { fontSize: 14, color: '#6b7280', fontWeight: '500' },
  tabTriggerTextActive: { color: '#111827' },
  tabContent: { paddingTop: 16 },
});

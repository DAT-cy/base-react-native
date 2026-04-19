import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, LayoutAnimation } from 'react-native';

interface AccordionItemProps {
  value: string;
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export function AccordionItem({
  value,
  title,
  children,
  defaultOpen = false,
}: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <View style={styles.item}>
      <TouchableOpacity
        style={styles.trigger}
        onPress={() => {
          LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
          setIsOpen(!isOpen);
        }}
        activeOpacity={0.7}
      >
        <Text style={styles.triggerText}>{title}</Text>
        <Text style={styles.chevron}>{isOpen ? '▲' : '▼'}</Text>
      </TouchableOpacity>
      {isOpen && <View style={styles.content}>{children}</View>}
    </View>
  );
}

interface AccordionProps {
  type?: 'single' | 'multiple';
  collapsible?: boolean;
  children: React.ReactNode;
}

export function Accordion({ type = 'single', collapsible = true, children }: AccordionProps) {
  return <View style={styles.root}>{children}</View>;
}

export function AccordionContent({ children }: { children: React.ReactNode }) {
  return <Text style={styles.contentText}>{children}</Text>;
}

export function AccordionTrigger({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

const styles = StyleSheet.create({
  root: {},
  item: { borderBottomWidth: 1, borderBottomColor: '#e5e7eb' },
  trigger: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 4,
  },
  triggerText: { fontSize: 15, fontWeight: '500', color: '#111827', flex: 1 },
  chevron: { fontSize: 12, color: '#6b7280', marginLeft: 8 },
  content: { paddingBottom: 16, paddingHorizontal: 4 },
  contentText: { fontSize: 14, color: '#6b7280', lineHeight: 22 },
});

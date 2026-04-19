import React, { createContext, useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface FormFieldContextValue {
  name: string;
  error?: string;
}

export const FormFieldContext = createContext<FormFieldContextValue>({ name: '' });

export function FormControl({ children }: { children: React.ReactNode }) {
  const { error } = useContext(FormFieldContext);
  return (
    <View>
      {children}
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

export function FormDescription({ children }: { children: React.ReactNode }) {
  return <Text style={styles.description}>{children}</Text>;
}

export function FormField({ name, children, error }: { name: string; children: React.ReactNode; error?: string }) {
  return (
    <FormFieldContext.Provider value={{ name, error }}>
      <View style={styles.field}>{children}</View>
    </FormFieldContext.Provider>
  );
}

export function FormItem({ children }: { children: React.ReactNode }) {
  return <View style={styles.item}>{children}</View>;
}

export function FormLabel({ children }: { children: React.ReactNode }) {
  return <Text style={styles.label}>{children}</Text>;
}

export function FormMessage({ name }: { name?: string }) {
  const { error } = useContext(FormFieldContext);
  if (!error) return null;
  return <Text style={styles.message}>{error}</Text>;
}

export { useFormField } from './useFormField';

const styles = StyleSheet.create({
  field: { marginBottom: 16 },
  item: {},
  label: { fontSize: 14, fontWeight: '500', color: '#374151', marginBottom: 4 },
  description: { fontSize: 12, color: '#6b7280', marginBottom: 4 },
  error: { fontSize: 12, color: '#ef4444', marginTop: 4 },
  message: { fontSize: 12, color: '#ef4444', marginTop: 4 },
});

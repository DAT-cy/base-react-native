import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';

type ToastVariant = 'default' | 'destructive';

interface Toast {
  id: string;
  title?: string;
  description?: string;
  variant?: ToastVariant;
}

interface ToastContextValue {
  toast: (props: Omit<Toast, 'id'>) => void;
}

const ToastContext = createContext<ToastContextValue>({ toast: () => {} });

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = useCallback((props: Omit<Toast, 'id'>) => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { ...props, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <ToastViewport toasts={toasts} onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))} />
    </ToastContext.Provider>
  );
}

export function ToastViewport({ toasts, onDismiss }: { toasts: Toast[]; onDismiss: (id: string) => void }) {
  return (
    <View style={styles.viewport}>
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} onDismiss={() => onDismiss(t.id)} />
      ))}
    </View>
  );
}

function ToastItem({ toast, onDismiss }: { toast: Toast; onDismiss: () => void }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 200, useNativeDriver: true }).start();
    const timer = setTimeout(() => {
      Animated.timing(fadeAnim, { toValue: 0, duration: 200, useNativeDriver: true }).start(() => onDismiss());
    }, 2700);
    return () => clearTimeout(timer);
  }, []);

  const isDestructive = toast.variant === 'destructive';

  return (
    <Animated.View style={[styles.toast, isDestructive && styles.toastDestructive, { opacity: fadeAnim }]}>
      {toast.title && <Text style={styles.toastTitle}>{toast.title}</Text>}
      {toast.description && <Text style={styles.toastDescription}>{toast.description}</Text>}
    </Animated.View>
  );
}

export function Toaster() {
  return null; // ToastViewport handles rendering
}

export function Toast({ children }: { children?: React.ReactNode }) {
  return <View>{children}</View>;
}
export function ToastAction() { return null; }
export function ToastClose() { return null; }
export function ToastDescription() { return null; }
export function ToastTitle() { return null; }

const styles = StyleSheet.create({
  viewport: { position: 'absolute', bottom: 48, left: 16, right: 16, zIndex: 9999 },
  toast: { backgroundColor: '#1f2937', borderRadius: 8, padding: 16, marginBottom: 8, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 8, elevation: 5 },
  toastDestructive: { backgroundColor: '#dc2626' },
  toastTitle: { color: '#fff', fontWeight: '600', fontSize: 14, marginBottom: 4 },
  toastDescription: { color: '#d1d5db', fontSize: 13 },
});

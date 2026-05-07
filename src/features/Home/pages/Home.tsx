import { useUserStore } from '@/stores/user';
import React from 'react';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function HomePage() {
  const insets = useSafeAreaInsets();
  const logout = useUserStore((s) => s.logout);

  return (
    <View 
      className="flex-1 justify-center items-center" 
      style={{ paddingTop: insets.top }}
    >
      <Text className="text-2xl font-bold">Home page</Text>
    </View>
  );
}


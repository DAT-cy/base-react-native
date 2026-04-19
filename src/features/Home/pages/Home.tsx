import { useUserStore } from '@/stores/user';
import React from 'react';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function HomePage() {
  const insets = useSafeAreaInsets();
  const logout = useUserStore((s) => s.logout);

  return (
    <View style={{ flex : 1 , justifyContent : 'center' , alignItems : 'center' , paddingTop : insets.top }}>
      <Text style={{   fontSize: 24, fontWeight: 'bold' ,}}>Home page</Text>
    </View>
  );
}


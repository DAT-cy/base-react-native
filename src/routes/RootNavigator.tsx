import LoginPage from '@/features/Auth/pages/Login';
import HomePage from '@/features/Home/pages/Home';
import NotFoundPage from '@/features/InappropriatePath/pages/NotFound';
import { useUserStore } from '@/stores/user';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

// ============================================================
// Type definitions
// ============================================================
export type RootStackParamList = {
  Index: undefined;
  Login: undefined;
  Home: undefined;
  NotFound: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

// ============================================================
// Root screen – tự động chuyển hướng theo auth state
// ============================================================
function IndexScreen() {
  const accessToken = useUserStore((s) => s.accessToken);
  return accessToken ? <LoginPage /> : <HomePage />;
}

// ============================================================
// Root navigator
// ============================================================
export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Index"
        screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
      >
        <Stack.Screen name="Index" component={IndexScreen} options={{ animation: 'fade' }} />
        <Stack.Screen name="Login" component={LoginPage} options={{ animation: 'fade' }} />
        <Stack.Screen name="Home" component={HomePage} />
        <Stack.Screen name="NotFound" component={NotFoundPage} options={{ animation: 'fade' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

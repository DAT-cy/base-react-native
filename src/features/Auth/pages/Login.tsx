import { network } from '@/config/net.config';
import { navigationService } from '@/routes';
import { useUserStore } from '@/stores/user';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function LoginPage() {
  const insets = useSafeAreaInsets();
  const login = useUserStore((state) => state.login);
  const [siteUrl, setSiteUrl] = useState(network.siteUrl);
  const [usr, setUsr] = useState('');
  const [pwd, setPwd] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleLogin = async () => {
    if (!siteUrl.trim() || !usr.trim() || !pwd.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ Site URL, tài khoản và mật khẩu!');
      return;
    }
    setLoading(true);
    try {
      await login({ usr: usr.trim(), pwd, siteUrl: siteUrl.trim() });
      navigationService.replace('Home');
    } catch (err: any) {
      Alert.alert('Đăng nhập thất bại', err?.message ?? 'Vui lòng kiểm tra lại thông tin!');
    } finally {
      setLoading(false);
    }
  };

  const getBorder = (field: string) =>
    focusedField === field ? 'border-indigo-500 bg-white' : 'border-slate-200 bg-slate-50';

  return (
    <View
      className="flex-1 bg-slate-100"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        {/* Logo & Header */}
        <View className="items-center mt-12 mb-8 px-6">
          <View className="w-[72px] h-[72px] rounded-2xl bg-indigo-600 items-center justify-center mb-4 shadow-lg shadow-indigo-500/40">
            <Text className="text-white text-[32px] font-bold">T</Text>
          </View>
          <Text className="text-slate-900 text-[26px] font-bold tracking-tight mb-1">
            Chào mừng trở lại
          </Text>
          <Text className="text-slate-500 text-[15px]">Đăng nhập để tiếp tục</Text>
        </View>

        {/* Form Card */}
        <View className="bg-white mx-4 rounded-3xl px-5 py-6 shadow-sm shadow-black/5">
          {/* Site URL */}
          <View className="mb-5">
            <Text className="text-[13px] font-semibold text-slate-600 mb-2 tracking-wide">
              Site URL
            </Text>
            <TextInput
              className={`border-[1.5px] rounded-xl px-4 py-[14px] text-[15px] text-slate-800 ${getBorder('site')}`}
              placeholder="https://your-site.erpnext.com"
              placeholderTextColor="#94a3b8"
              value={siteUrl}
              onChangeText={setSiteUrl}
              onFocus={() => setFocusedField('site')}
              onBlur={() => setFocusedField(null)}
              keyboardType="url"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          {/* Username */}
          <View className="mb-5">
            <Text className="text-[13px] font-semibold text-slate-600 mb-2 tracking-wide">
              Username
            </Text>
            <TextInput
              className={`border-[1.5px] rounded-xl px-4 py-[14px] text-[15px] text-slate-800 ${getBorder('usr')}`}
              placeholder="Nhập username"
              placeholderTextColor="#94a3b8"
              value={usr}
              onChangeText={setUsr}
              onFocus={() => setFocusedField('usr')}
              onBlur={() => setFocusedField(null)}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          {/* Password */}
          <View className="mb-4">
            <Text className="text-[13px] font-semibold text-slate-600 mb-2 tracking-wide">
              Password
            </Text>
            <View className="relative">
              <TextInput
                className={`border-[1.5px] rounded-xl px-4 py-[14px] pr-11 text-[15px] text-slate-800 ${getBorder('pwd')}`}
                placeholder="Nhập mật khẩu"
                placeholderTextColor="#94a3b8"
                value={pwd}
                onChangeText={setPwd}
                onFocus={() => setFocusedField('pwd')}
                onBlur={() => setFocusedField(null)}
                secureTextEntry={!showPwd}
              />
              <Pressable
                onPress={() => setShowPwd(!showPwd)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                <Text className="text-[18px]">{showPwd ? '👁️' : '👁️‍🗨️'}</Text>
              </Pressable>
            </View>
          </View>

          {/* Forgot password */}
          <View className="items-end mb-6">
            <Pressable>
              <Text className="text-[13px] text-indigo-600 font-semibold">Quên mật khẩu?</Text>
            </Pressable>
          </View>

          {/* Login Button */}
          <Pressable
            onPress={handleLogin}
            disabled={loading}
            className={`rounded-xl py-4 items-center justify-center shadow shadow-indigo-500/40 ${
              loading ? 'bg-indigo-300' : 'bg-indigo-600 active:bg-indigo-700'
            }`}
          >
            {loading ? (
              <ActivityIndicator size="small" color="#ffffff" />
            ) : (
              <Text className="text-white text-[16px] font-bold tracking-wide">Đăng nhập</Text>
            )}
          </Pressable>
        </View>

        {/* Footer */}
        <View className="flex-row justify-center mt-8">
          <Text className="text-[14px] text-slate-500">Chưa có tài khoản? </Text>
          <Pressable>
            <Text className="text-[14px] text-indigo-600 font-bold">Đăng ký ngay</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

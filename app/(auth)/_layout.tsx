import { Stack, useRouter, useSegments } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import useAuthStore from '../../features/auth/auth';

export default function AuthLayout() {
  const router = useRouter();
  const segments = useSegments();
  const { user, initialize, loading } = useAuthStore();

  useEffect(() => {
    // Initialize auth state on mount
    initialize();
  }, [initialize]);

  useEffect(() => {
    // If the user is authenticated, redirect away from auth screens
    if (!loading && user) {
      router.replace('/(tabs)');
    }
  }, [user, loading, router]);

  if (loading && segments[0] === '(auth)') {
    // Show loading screen while checking auth state
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={{ marginTop: 10 }}>Loading...</Text>
      </View>
    );
  }

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#f5f5f5',
        },
        headerShadowVisible: false,
        headerShown: false,
        headerTitle: '',
      }}
    />
  );
}

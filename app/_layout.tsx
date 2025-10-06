import { Stack } from 'expo-router';
import React from 'react';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Trang chủ" }} />
      <Stack.Screen name="about" options={{ title: "Giới thiệu" }} />
      <Stack.Screen name="contact" options={{ title: "Liên hệ" }} />
      <Stack.Screen name='bai1' />
      <Stack.Screen name='(bai2)' />
      <Stack.Screen name='bai3' />
    </Stack>
  );
}


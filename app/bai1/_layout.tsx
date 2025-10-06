import { Stack } from 'expo-router'
import React from 'react'

export default function Bai1Layout() {
  return (
    <Stack>
      <Stack.Screen name='index' options={{ title: 'Trang chủ' }} />
      <Stack.Screen name='[id]' options={{ title: 'Trang chi tiết' }} />
    </Stack>
  )
}

import { useNavigation, useRoute } from '@react-navigation/native';
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function DetailsScreen() {
  const navigation = useNavigation();
  const route = useRoute();

  // Nhận dữ liệu được truyền qua
  const { id } = route.params as { id: number };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Đây là màn hình chi tiết</Text>
      <Text style={styles.text}>ID sản phẩm: {id}</Text>
      <Button title="Quay lại" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 20, marginBottom: 15 },
});

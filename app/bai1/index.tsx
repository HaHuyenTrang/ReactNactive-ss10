import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, Button, FlatList, StyleSheet } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();

  const products = [
    { id: 1, name: 'Sản phẩm A' },
    { id: 2, name: 'Sản phẩm B' },
    { id: 3, name: 'Sản phẩm C' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Danh sách sản phẩm</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.text}>{item.name}</Text>
            {/* <Button
              title="Xem chi tiết"
              onPress={() => router.push(`/bai1/${item.id}`)
              } 
            />   */}


          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  item: { marginBottom: 15, backgroundColor: '#eee', padding: 10, borderRadius: 10 },
  text: { fontSize: 18, marginBottom: 5 },
});

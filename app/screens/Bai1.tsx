import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function Bai1({ navigation }: any) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Trang chi tiết</Text>
            <Button title="Go back" onPress={() => navigation.goBack()} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
});

import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function B1({ navigation }: any) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Trang chủ</Text>
            <Button
                title="Go to Bai1"
                onPress={() => navigation.navigate('Bai1')} // đúng tên route
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
});

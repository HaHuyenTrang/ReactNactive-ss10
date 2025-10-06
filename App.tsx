import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import B1 from './app/screens/B1';
import Bai1 from './app/screens/Bai1';

type RootStackParamList = {
    B1: undefined;
    Bai1: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="B1">
                <Stack.Screen name="B1" component={B1} options={{ title: 'Home' }} />
                <Stack.Screen name="Bai1" component={Bai1} options={{ title: 'Bài 1' }} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}

import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import B1 from './B1';
import Bai1 from './Bai1';

type RootStackParamList = {
    Home: undefined;
    Bai1: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function Home1() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Home">
                <Stack.Screen
                    name="Home"
                    component={B1}
                    options={{ title: 'Home' }}
                />
                <Stack.Screen
                    name="Bai1"
                    component={Bai1}
                    options={{ title: 'Bài 1' }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}

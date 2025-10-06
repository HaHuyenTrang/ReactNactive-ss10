import React from 'react'
import { Text, View } from 'react-native'
import { Link } from 'expo-router'

export default function index() {
    return (
        <View>
            {/* <Home1 /> */}
            <Text>Home page</Text>
            <Link href="contact">
                <Text>Contact</Text>
            </Link>
        </View>
    )
}

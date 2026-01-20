import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type Props = {
    name: string;
}

export default function GroceryListDetail( { name }: Props) {
    return (
        <View style={styles.container}>
            <Text>{name}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        
    }
})
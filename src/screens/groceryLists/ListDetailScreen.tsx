import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { GroceryList } from '../../models/domain/GroceryList';

export default function ListDetailScreen() {
    const [name, setName] = useState('Example')
    const [groceryList, setGroceryList] = useState<GroceryList | null>(null)

    return (
        <View style={styles.container}>
            
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        margin: 10,
        padding: 10,
        alignItems: 'center'
    },
})
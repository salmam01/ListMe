import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { GroceryList } from '../../models/domain/GroceryList';
import { useGroceryListContext } from '../../contexts/GroceryListContext';

export default function ListDetailScreen() {
    const {
        selectedList,
        setSelectedList
    } = useGroceryListContext();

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
import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CreateButton from './components/buttons/CreateButton';
import CreateGroceryListForm from './components/groceries/CreateGroceryListForm';

export default function CreateGroceryListScreen() {
    const [name, setName] = useState('');
    const [create, setCreate] = useState(Boolean);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Create new Grocery List
            </Text>
            <CreateGroceryListForm
                name={name}
                onChangeName={setName}
            />
            <CreateButton
                onClick={() => setCreate}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        margin: 10,
        padding: 20,
        backgroundColor: '#8F7FEE',
        borderRadius: 10
    },
    title: {
        fontSize: 30,
        fontWeight: '600',
        margin: 5,
        color: '#FE9F4D',
        textAlign: 'center'
    }
})
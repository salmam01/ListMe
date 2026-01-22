import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CreateListButton from '../components/buttons/CreateListButton';
import ListNameForm from '../components/groceries/ListNameForm';
import { useNavigation } from '@react-navigation/native';

export default function NewListScreen() {
    const navigator = useNavigation();
    const [name, setName] = useState('');

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Create new Grocery List
            </Text>
            <ListNameForm
                name={name}
                onChangeName={setName}
            />
            <CreateListButton
                isDisabled={name.length <= 0}
                onClick={() => navigator.navigate("AddItemsScreen")}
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
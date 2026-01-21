import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

type Props = {
    name: string;
    onChangeName: (value: string) => void;
}

export default function ListNameForm({ name, onChangeName }: Props) {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>Name</Text>
            <TextInput 
                placeholder='Name for new grocery list'
                clearButtonMode='always'
                autoCapitalize='none'
                autoCorrect={false}
                style={styles.input}
                value={name}
                onChangeText={onChangeName}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        margin: 20,
        padding: 5
    },
    label: {
        fontSize: 22,
        marginVertical: 5,
        marginHorizontal: 15
    },
    input: {
        borderWidth: 1,
        borderRadius: 20,
        minHeight: 60,
        paddingHorizontal: 20,
        backgroundColor: '#FFFFFF',
        borderColor: '#B0B0B0'
    }
})
import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

type Props = {
    query: string,
    onQueryChange: (value: string) => void
};

export default function ItemSearchbar({ query, onQueryChange } : Props) {
    return (
        <View style={styles.container}>
            <TextInput 
                style={styles.input}
                value={query}
                onChangeText={onQueryChange}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        margin: 20,
        padding: 5
    },
    input: {
        borderWidth: 1,
        borderRadius: 25,
        minHeight: 60,
        backgroundColor: '#FFFFFF',
        borderColor: '#B0B0B0'
    }
});
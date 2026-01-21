import React from 'react';
import { SafeAreaView, StyleSheet, TextInput, View } from 'react-native';

type Props = {
    query: string,
    onQueryChange: (value: string) => void
};

export default function ItemSearchbar({ query, onQueryChange } : Props) {
    return (
        <View style={styles.container}>
            <TextInput 
                placeholder='Search for items'
                clearButtonMode='always'
                autoCapitalize='none'
                autoCorrect={false}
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
        borderRadius: 20,
        minHeight: 60,
        paddingHorizontal: 20,
        backgroundColor: '#FFFFFF',
        borderColor: '#B0B0B0'
    }
});
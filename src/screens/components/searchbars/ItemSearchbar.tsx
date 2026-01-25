import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

type Props = {
    query: string,
    onQueryChange: (value: string) => void
};

export default function ItemSearchbar({ query, onQueryChange } : Props) {
    return (
        <View style={styles.container}>
            <Icon name="search" size={28} color='#968d8d' style={styles.icon}/>
            <TextInput 
                placeholder='Search for items'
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
        width: '90%',
        alignItems: 'center',
        alignSelf: 'center',
        flexDirection: 'row',
        marginVertical: 10,
        marginTop: 20,
        backgroundColor: '#FFFFFF',
        borderColor: '#B0B0B0',
        borderRadius: 20,
        borderWidth: 1,
        paddingHorizontal: 20,
        minHeight: 60
    },
    icon: {
        marginRight: 10
    },
    input: {
        flex: 1,
        fontSize: 16
    },
});
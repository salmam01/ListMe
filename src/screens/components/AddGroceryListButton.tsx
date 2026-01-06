import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
    onClick: () => void;
}

export default function AddGroceryListButton({ onClick }: Props) {
    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.button} onPress={onClick}>
                <Text style={styles.text}>+</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create ({
    container: {
        flexDirection: 'row',
        alignSelf: 'flex-end',
        margin: 10
    },
    button: {
        backgroundColor: '#FE9F4D',
        borderWidth: 2.5,
        borderRadius: 50,
        borderColor: '#f8d4afa6',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 25
    },
    text: {
        fontSize: 60,
        fontWeight: '400'
    }
});
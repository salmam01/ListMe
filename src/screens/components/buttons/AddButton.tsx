import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Pressable } from 'react-native';

type Props = {
    onClick: () => void;
}

export default function AddButton({ onClick }: Props) {
    return (
        <View style={styles.container}>
            <Pressable style={styles.button} onPress={onClick}>
                <Text style={{ fontSize: 36, color: '#fff' }}>+</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create ({
    container: {
        position: 'absolute',
        right: 20,
        bottom: 20,
    },
        button: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#FE9F4D',

        justifyContent: 'center',
        alignItems: 'center',

    },
    text: {
        fontSize: 60,
        fontWeight: '400'
    }
});
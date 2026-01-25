import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
    isDisabled: boolean;
    action: string;
    onClick: () => void;
}

export default function CreateListButton({ isDisabled, action, onClick }: Props) {
    return (
        <View style={styles.container}>
            <TouchableOpacity 
                style={[
                    styles.button,
                    { backgroundColor: isDisabled ? '#ccc' : '#FE9F4D' }
                ]} 
                onPress={onClick}
                disabled={isDisabled}>
                <Text style={styles.text}>{action}</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create ({
    container: {
        flexDirection: 'row',
        alignSelf: 'center',
        margin: 10,
        marginVertical: 20
    },
    button: {
        backgroundColor: '#FE9F4D',
        borderWidth: 2,
        borderRadius: 15,
        borderColor: '#f8d4afa6',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 15,
        paddingHorizontal: 25
    },
    text: {
        fontSize: 25,
        fontWeight: '600'
    }
});
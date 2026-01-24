import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Pressable } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

type Props = {
    style?: any;
    textStyle?: any;
    action: string;
    onClick: () => void;
}

export default function ActionButton({ style, action, onClick }: Props) {
    return (
        <Pressable 
            style={[styles.button, style]} 
            onPress={onClick}>
            <Icon name={action} style={styles.text}/>
        </Pressable>
    );
}

const styles = StyleSheet.create ({
    button: {
        margin: 5,
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#FE9F4D',
        justifyContent: 'center',
        alignItems: 'center'
    },
    text: {
        fontSize: 24,
        color: '#fff'
    }
});
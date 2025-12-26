import React from 'react';
import { Button, StyleSheet, View } from 'react-native';

export default function AddGroceryListButton(props) {
    return (
        <View style={style.fixToText}>
            <Button onPress={null} title='+'/>
        </View>
    );
}

const style = StyleSheet.create ({
    fixToText: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    }
});
import React from 'react';
import { Image, ImageSourcePropType, StatusBar, StyleSheet, Text, View, Dimensions } from 'react-native';

type Props = {
    title: string;
    icon: ImageSourcePropType;
};

export default function Header({ title, icon }: Props) {
    return (
        <View style={style.container}>
            <Image source={icon} style={style.image}></Image>
            <Text style={style.title}>{title}</Text>
        </View>
    );
}

const style = StyleSheet.create ({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
        minHeight: StatusBar.currentHeight,
        width: Dimensions.get('window').width,
        padding: 15
    },
    image: {
        width: 50,
        height: 50
    },
    title: {
        fontSize: 35,
        fontWeight: '800',
        color: '#8F7FEE',
        marginLeft: 10
    }
});
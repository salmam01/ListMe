import React from 'react';
import { Image, ImageSourcePropType, StatusBar, StyleSheet, Text, View, Dimensions } from 'react-native';

type Props = {
    title: string;
    icon: ImageSourcePropType;
};

export default function Header({ title, icon }: Props) {
    return (
        <View style={styles.container}>
            <Image source={icon} style={styles.image}></Image>
            <Text style={styles.title}>{title}</Text>
        </View>
    );
}

const styles = StyleSheet.create ({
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
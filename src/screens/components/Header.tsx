import React from 'react';
import { Image, ImageSourcePropType, Text, View } from 'react-native';

type Props = {
    title: string;
    icon: ImageSourcePropType;
};

export default function Header({ title, icon }: Props) {
    return (
        <View>
            <Image source={icon}></Image>
            <Text>{title}</Text>
        </View>
    );
}
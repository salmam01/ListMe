import React from 'react';
import { Image, StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { Item } from '../../../models/domain/Item';
import { FlatList } from 'react-native-gesture-handler';

type Props = {
    items: Item[],
    onItemClicked: boolean,
    isLoading: boolean
};

export default function QueryResults({ items, onItemClicked, isLoading }: Props) {
    if (isLoading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size={'large'} color={'#5500dc'}></ActivityIndicator>
            </View>
        );
    }
    return (
        <FlatList 
            data={items}
            renderItem={({ item }) => 
                <View>                    
                    <Image 
                        source={
                            item.image
                            ? { uri: item.image } : 
                            require("../../../assets/placeholder.svg")
                        }
                        style={styles.image}
                        resizeMode="contain"
                    />
                    <Text onPress={() => onItemClicked}>
                        {item.name}
                    </Text>
                </View>
            }
        />
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    image: {
        width: 50,
        height: 50
    }
});
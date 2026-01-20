import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Item } from '../../../models/domain/Item';
import { FlatList } from 'react-native-gesture-handler';

type Props = {
    items: Item[],
    onItemClicked: boolean
};

export default function QueryResults({ items, onItemClicked }: Props) {
    return (
        <FlatList 
            data={items}
            renderItem={({ item }) => 
                <View>
                    <Text onPress={() => onItemClicked}>
                        {item.name}
                    </Text>
                    <Image 
                        source={{ uri: item.image }}
                        style={styles.image}
                        resizeMode="contain"
                    />
                </View>
            }
        />
    );
}


const styles = StyleSheet.create({
    image: {
        width: 50,
        height: 50
    }
});
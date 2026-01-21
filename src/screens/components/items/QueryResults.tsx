import React from 'react';
import { Image, StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { Item } from '../../../models/domain/Item';
import { FlatList } from 'react-native-gesture-handler';

type Props = {
    items: Item[],
    selectedItems: Item[],
    onItemClicked: (item: Item) => void,
    isLoading: boolean
};

export default function QueryResults({ items, selectedItems, onItemClicked, isLoading }: Props) {
    if (isLoading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size={'large'} color={'#5500dc'}></ActivityIndicator>
            </View>
        );
    }

    return (
        <FlatList 
            data={items}
            contentContainerStyle={styles.listContainer}
            scrollEnabled={true}
            keyExtractor={item => item.id}
            renderItem={({ item }) => 
                <View style={styles.itemContainer}>                    
                    <Image 
                        source={
                            item.image
                                ? { uri: item.image } : 
                                require("../../../assets/Placeholder.png")
                        }
                        style={styles.image}
                        resizeMode="contain"
                    />
                    <Text
                        style={styles.text}
                        onPress={() => onItemClicked(item)}>
                            {item.name}
                    </Text>
                </View>
            }
        />
    );
}

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    listContainer: {
        paddingVertical: 10
    },
    itemContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        padding: 10
    },
    item: {
        padding: 5,
        backgroundColor: '#'
    },
    image: {
        width: 75,
        height: 75,
        marginRight: 10
    },
    text: {
        alignSelf: 'center'
    }
});
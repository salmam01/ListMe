import React from 'react';
import { Image, StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { Item } from '../../../models/domain/Item';
import { FlatList } from 'react-native-gesture-handler';
import { Pressable } from 'react-native';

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
                <ActivityIndicator size={'large'} color={'#5500dc'}/>
            </View>
        );
    }

    return (
        <FlatList 
            data={items}
            contentContainerStyle={styles.listContainer}
            scrollEnabled={true}
            keyExtractor={item => item.id?.toString() ?? Math.random().toString()}
            renderItem={({ item }) => 
                <Pressable style={styles.card} onPress={() => onItemClicked(item)}>                  
                    <Image 
                        source={
                            item.imageUrl
                                ? { uri: item.imageUrl } : 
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
                </Pressable>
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
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        margin: 8,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd',
        elevation: 4,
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
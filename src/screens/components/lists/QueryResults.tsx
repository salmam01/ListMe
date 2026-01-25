import React from 'react';
import { Image, StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { Item } from '../../../models/domain/Item';
import { FlatList } from 'react-native-gesture-handler';
import { Pressable } from 'react-native';

type Props = {
    items: Item[],
    selectedItems: Item[],
    onItemClicked: (item: Item) => void,
    isLoading: boolean,
    noItemsFound: boolean
};

export default function QueryResults(
    { items, selectedItems, onItemClicked, isLoading, noItemsFound }: Props
) {
    if (isLoading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size={'large'} color={'#5500dc'}/>
            </View>
        );
    }

    if(noItemsFound) {
        return(
            <View style={styles.loadingContainer}>
                <Text style={styles.noItemsFoundText}>No Items found.</Text>
            </View>
        );
    }
    //  check if the item is current in the selected items list 
    const isSelected = (item: Item) => selectedItems.some(i => i.sourceId === item.sourceId);

    return (
        <FlatList 
            data={items}
            contentContainerStyle={styles.listContainer}
            scrollEnabled={true}
            keyExtractor={item => {
                if (item.sourceId) return `api-${item.sourceId}`;

                if (item.id !== undefined && item.id !== null) return `local-${item.id}`;
            }}
            renderItem={({ item }) => {
                const selected = isSelected(item);
                return (
                <Pressable 
                    style={[styles.card, selected && styles.selectedCard]} 
                    onPress={() => onItemClicked(item)}
                >                  
                    {item.selfCreated ? (
                    <Image
                        source={
                            item.imagePath
                                ? { uri: item.imagePath } 
                                : require("../../../assets/Placeholder.png")
                        }
                        style={styles.image}
                        resizeMode="contain"
                    />
                    ) : (
                    <Image 
                        source={
                            item.imageUrl
                                ? { uri: item.imageUrl } 
                                : require("../../../assets/Placeholder.png")
                        }
                        style={styles.image}
                        resizeMode="contain"
                    />
                    )}
                    <Text
                        style={styles.text}
                        onPress={() => onItemClicked(item)}>
                            {item.name}
                    </Text>
                </Pressable>
                );
            }}
        />
    );
}

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    noItemsFoundText: {
        fontSize: 20,
        fontStyle: 'italic',
        padding: 20,
        color: '#cfcccc',
        textAlign: 'center'
    },
    listContainer: {
        paddingVertical: 10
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
    selectedCard: {
        backgroundColor: '#98f583', 
        borderColor: '#0F5132'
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
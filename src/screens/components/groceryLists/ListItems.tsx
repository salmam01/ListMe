import React from 'react';
import { GroceryList } from '../../../models/domain/GroceryList';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Item } from '../../../models/domain/Item';

type Props = {
    items: Item[];
    onItemClick: (selectedItem: Item) => void
}

export default function ListItems({ items, onItemClick }: Props) {
    if (items.length == 0) {
        return (
            <View style={styles.container}>
                <Text style={styles.placeholderText}>No Items in list. Click "+" to add one!</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            return (
                <FlatList data={
                    items
                }
                renderItem={({ item }) => 
                    <Text 
                        style={styles.item}
                        onPress={() => onItemClick(item)}>
                            {item.name}
                    </Text>}
                />
            );
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  item: {
    padding: 20,
    marginTop: 20,
    minWidth: 375,
    fontSize: 25,
    textAlign: 'center',
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    fontWeight: '500',
    borderWidth: 2,
    borderColor: '#B0B0B0',
    borderRadius: 50
  },
  placeholderText: {
    fontSize: 20,
    fontStyle: 'italic',
    padding: 20,
    color: '#cfcccc',
    textAlign: 'center'
  },
});
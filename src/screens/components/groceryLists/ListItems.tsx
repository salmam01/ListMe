import React from 'react';
import { GroceryList } from '../../../models/domain/GroceryList';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Item } from '../../../models/domain/Item';
import ActionButton from '../buttons/ActionButton';

type Props = {
    items: Item[];
    onItemClick: (selectedItem: Item) => void
    onDelete: () => void;
}

export default function ListItems({ items, onItemClick, onDelete }: Props) {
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
                    <View style={styles.itemContainer}>
                        <Text 
                            style={styles.item}
                            onPress={() => onItemClick(item)}>
                                {item.name}
                        </Text>
                        <ActionButton
                            style={styles.deleteButton}
                            action='delete'
                            onClick={onDelete}
                        />
                    </View>
                }/>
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
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#B0B0B0',
    borderRadius: 50,
    alignSelf: 'center',
  },
  item: {
    padding: 20,
    marginTop: 20,
    minWidth: 375,
    fontSize: 18,
    textAlign: 'center'
  },
  placeholderText: {
    fontSize: 20,
    fontStyle: 'italic',
    padding: 20,
    color: '#cfcccc',
    textAlign: 'center'
  },
  deleteButton: {
    margin: 5,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FE9F4D',
  }
});
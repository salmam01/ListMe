import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useGroceryListContext } from '../../contexts/GroceryListContext';
import { Item } from '../../models/domain/Item';
import ListDetails from '../components/groceryLists/ListDetails';
import ListItems from '../components/groceryLists/ListItems';
import AddButton from '../components/buttons/AddButton';

export default function ListDetailScreen() {
    const {
        selectedList,
        listItems
    } = useGroceryListContext();

    return (
        <View style={styles.container}>
            <ListDetails 
                list={selectedList}
            />
            <ListItems
                items={listItems}
                onItemClick={null} // TODO: toggle purchased
            />
            <AddButton
                onClick={null} // TODO: add items to already existing grocery list
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        margin: 10,
        padding: 10,
        alignItems: 'center'
    },
})
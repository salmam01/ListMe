import React, { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { useGroceryListContext } from '../../contexts/GroceryListContext';
import ListDetails from '../components/groceryLists/ListDetails';
import ListItems from '../components/groceryLists/ListItems';
import ActionButton from '../components/buttons/ActionButton';
import { useNavigation } from '@react-navigation/native';
import { GroceryListNav } from '../../navigation/stack/GroceryListNavigator';
import { deleteGroceryList } from '../../database/repositories/GroceryListRepository';
import { removeItemFromList, togglePurchased } from '../../database/repositories/GroceryListEntryRepository';

export default function ListDetailScreen() {
    const navigator = useNavigation<GroceryListNav<'ListDetailScreen'>>();
    
    const {
        selectedList,
        listItems,
        refreshListItems,
        refreshLists
    } = useGroceryListContext();

    const editListName = async() => {

    };

    const deleteList = async() => {
        Alert.alert("Delete Item", "Are you sure you want to delete this Grocery List?", [
        { text: "Cancel", style: "cancel" },
            {
                text: "Delete",
                style: "destructive",
                onPress: async () => {
                    await deleteGroceryList(selectedList.id);
                    navigator.navigate('MainListsScreen');
                    refreshLists();
                },
            },
        ]);
    };

    const addItemsToList = async() => {

    };

    const toggleItemPurchased = async(itemId: number) => {
        await togglePurchased(itemId);
        refreshListItems(selectedList.id);
    };

    const deleteItemFromList = async(itemId: number) => {
        await removeItemFromList(itemId);
        refreshListItems(selectedList.id);
    };

    return (
        <View style={styles.container}>
            <ListDetails 
                onEdit={editListName}
                onDelete={deleteList}
                list={selectedList}
            />
            <ListItems
                items={listItems}
                onItemClick={null} // TODO: toggle purchased
                onPurchasedToggle={toggleItemPurchased}
                onDelete={deleteItemFromList}
            />
            <View style={styles.buttonContainer}>
                <ActionButton
                    action='add'
                    style={styles.actionButton}
                    textStyle={styles.actionButtonText}
                    onClick={addItemsToList} // TODO: add items to already existing grocery list
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center'
    },
    buttonContainer: {
        position: 'absolute',
        right: 20,
        bottom: 20,
    },
    actionButton: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#FE9F4D',
        justifyContent: 'center',
        alignItems: 'center'
    },
    actionButtonText: {
        fontSize: 35,
        color: '#fff'
    }
})
import React, { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { useGroceryListContext } from '../../contexts/GroceryListContext';
import ListDetails from '../components/groceryLists/ListDetails';
import ListItems from '../components/groceryLists/ListItems';
import ActionButton from '../components/buttons/ActionButton';
import { useNavigation } from '@react-navigation/native';
import { GroceryListNav } from '../../navigation/stack/GroceryListNavigator';
import { deleteGroceryList } from '../../database/repositories/GroceryListRepository';

export default function ListDetailScreen() {
    const navigator = useNavigation<GroceryListNav<'ListDetailScreen'>>();
    
    const {
        selectedList,
        listItems,
        refreshLists
    } = useGroceryListContext();

    const addItemsToList = async() => {

    };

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

    const deleteItemsFromList = async() => {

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
                onDelete={deleteItemsFromList}
                onItemClick={null} // TODO: toggle purchased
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
        fontSize: 28,
        color: '#fff'
    }
})
import React, { useCallback, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { GroceryListNav } from '../../navigation/stack/GroceryListNavigator';
import { deleteGroceryList, getGroceryListById, updateGroceryListName } from '../../database/repositories/GroceryListRepository';
import { removeItemFromList, togglePurchased, updateQuantity } from '../../database/repositories/GroceryListEntryRepository';
import { mapEntityToGroceryList } from '../../services/utils/EntityMapper';
import { useGroceryListContext } from '../../states/contexts/GroceryListContext';
import ListDetails from '../components/ListDetails';
import ChangeNameModal from '../components/modals/ChangeNameModal';
import ListItems from '../components/lists/ListItems';
import ActionButton from '../components/buttons/ActionButton';
import ErrorBanner from '../components/banners/ErrorBanner';
import { ItemEntry } from '../../models/domain/GroceryListEntry';


export default function ListDetailScreen() {
    const navigator = useNavigation<GroceryListNav<'ListDetailScreen'>>();

    const [newName, setNewName] = useState('');
    const [modalVisible, setModalVisible] = useState(false);
    const {
        selectedList,
        setSelectedList,
        listItems,
        refreshListItems,
        refreshLists,
        setIsLoading,
        isError,
        setIsError,
        errorMessage,
        setErrorMessage
    } = useGroceryListContext();

    const refreshList = async() => {
        if (!selectedList) return;
        setIsError(false);
        setIsLoading(true);


        try {
            const list = await getGroceryListById(selectedList.id);
            setSelectedList(mapEntityToGroceryList(list));

        } catch (err) {
            console.log("An error ocurred while refreshing grocery list information: ", err);
            setErrorMessage("An error occurred.");
            setIsError(true);

        } finally {
            setIsLoading(false);
        }
    };

    const saveNewName = async() => {
        setIsError(false);
        const newNameTrim = newName.trim();

        if (!newNameTrim || newNameTrim === selectedList.name) {
            setModalVisible(false);
            setNewName(selectedList.name);
            return;
        }
        try {
            await updateGroceryListName(selectedList.id, newName);
            setModalVisible(false);
            refreshList();

        } catch (err) {
            console.log("An error ocurred while editing grocery list name: ", err);
            setErrorMessage("Failed to change grocery list name.");
            setIsError(true);
        }
    };

    const openModal = () => {
        setNewName(selectedList.name);
        setModalVisible(true);
    };

    const closeModal = () => {
        setNewName(selectedList.name);
        setModalVisible(false);
    }

    const deleteList = async() => {
        setIsError(false);

        Alert.alert("Delete Grocery List", "Are you sure you want to delete this Grocery List?", [
        { text: "Cancel", style: "cancel" },
            {
                text: "Delete",
                style: "destructive",
                onPress: async () => {
                    try {
                        await deleteGroceryList(selectedList.id);
                        navigator.navigate('MainListsScreen');
                        setSelectedList(undefined);
                        refreshLists();

                    } catch (err) {
                        console.log("An error ocurred while deleting grocery list: ", err);
                        setErrorMessage("Failed to delete grocery list.");
                        setIsError(true);
                    }
                },
            },
        ]);
    };

    const addItemsToList = async() => {
        navigator.navigate('AddItemsToListScreen');
    };

    const toggleItemPurchased = async(itemId: number) => {
        setIsError(false);

        try {
            await togglePurchased(itemId);
            refreshListItems(selectedList.id);

        } catch (err) {
            console.log("An error ocurred while setting item to purchased: ", err);
            setErrorMessage("An error occurred.");
            setIsError(true);
        }
    };

    const increaseItemQuantity = async (item: ItemEntry) => {
        setIsError(false);

        try {
            await updateQuantity(item.entryId, item.quantity + 1);
            refreshListItems(selectedList.id);

        } catch (err) {
            console.error("An error occurred while decreasing item quantity: ", err)
            setErrorMessage("An error occurred.");
            setIsError(true);
        }
    };

    const decreaseItemQuantity = async (item: ItemEntry) => {
        setIsError(false);

        try {
            const newValue = Math.max(item.quantity - 1, 1);
    
            await updateQuantity(item.entryId, newValue);
            refreshListItems(selectedList.id);

        } catch (err) {
            console.error("An error occurred while decreasing item quantity: ", err)
            setErrorMessage("An error occurred.");
            setIsError(true);
        }
    };

    const deleteItemFromList = async(itemId: number) => {
        setIsError(false);

        try {
            await removeItemFromList(itemId);
            refreshListItems(selectedList.id);

        } catch (err) {
            console.log("An error ocurred while deleting items from list: ", err);
            setErrorMessage("Failed to delete item from list.");
            setIsError(true);
        }
    };

    useFocusEffect(
        useCallback(() => {
            if (!selectedList) return;
            refreshListItems(selectedList.id);
        }, [selectedList?.id])
    );

    return (
        <View style={styles.container}>
            {isError && 
                <ErrorBanner message={errorMessage}/>
            }
            <ListDetails 
                onEdit={openModal}
                onDelete={deleteList}
                list={selectedList}
            />

            <ChangeNameModal 
                newName={newName}
                setNewName={setNewName}
                saveNewName={saveNewName}
                closeModal={closeModal}
                isModalVisible={modalVisible}
            />

            <ListItems
                items={listItems}
                onPurchasedToggle={toggleItemPurchased}
                increaseQuantity={increaseItemQuantity}
                decreaseQuantity={decreaseItemQuantity}
                onDelete={deleteItemFromList}
            />

            <View style={styles.buttonContainer}>
                <ActionButton
                    action='add'
                    style={styles.actionButton}
                    textStyle={styles.actionButtonText}
                    onClick={addItemsToList}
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
});
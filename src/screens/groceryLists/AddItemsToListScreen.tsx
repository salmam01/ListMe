import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import CreateListButton from '../components/buttons/CreateListButton';
import ItemSearchbar from '../components/items/ItemSearchbar';
import QueryResults from '../components/groceryLists/QueryResults';
import { getQueryResults } from '../../services/api/ApiService';
import { Item } from '../../models/domain/Item';
import { useNavigation } from '@react-navigation/native';
import { GroceryListNav } from '../../navigation/stack/GroceryListNavigator';
import { useGroceryListContext } from '../../contexts/GroceryListContext';
import { createGroceryList } from '../../database/repositories/GroceryListRepository';
import { addItemToList } from '../../database/repositories/GroceryListEntryRepository';
import { upsertItem } from '../../database/repositories/ItemRepository';
import { mapDtoToItem } from '../../services/utils/DtoMapper';
import SelectedListItems from '../components/groceryLists/SelectedListItems';
import ErrorToast from '../components/ErrorToast';
import ListItems from '../components/groceryLists/ListItems';
import { ImageService } from '../../services/images/ImageService';


export default function AddItemsToListScreen() {
    const navigator = useNavigation<GroceryListNav<'AddItemsToListScreen'>>();

    const [query, setQuery] = useState('');
    const prevQuery = useRef<string | null>(null);
    const [items, setItems] = useState<Item[]>([]);
    const [selectedItems, setSelectedItems] = useState<Item[]>([]);
    const [noItemsFound, setNoItemsFound] = useState(false);

    const {
        newListName,
        refreshLists,
        setNewListName,
        isLoading,
        setIsLoading,
        isError,
        setIsError,
        errorMessage,
        setErrorMessage
    } = useGroceryListContext();

    useEffect(() => {
        if (prevQuery.current == query) return;
        if (query.length < 2) return;
        
        const fetchItems = setTimeout(async () => {
            setIsLoading(true);
            setIsError(false);
            setNoItemsFound(false);
    
            try {
                const result = await getQueryResults(query);
                const mappedItems = mapDtoToItem(result);
                setItems(mappedItems);

                if (mappedItems.length == 0) {
                    setNoItemsFound(true);
                }

            } catch (err) {
                setIsError(true);
                setNoItemsFound(true);
                setErrorMessage("An error occurred while loading grocery lists.");
            } finally {
                setIsLoading(false);
                prevQuery.current = query;
            }
    
        }, 1000);
        
        return () => clearTimeout(fetchItems);
    }, [query]);

    // Returns a new array including the item we want to add
    const addToSelectedItems = (item: Item) => {
        const existingItem = selectedItems.find(
            selectedItem => selectedItem.sourceId === item.sourceId
        );

        // item.quantity + 1 instead of adding it to the list again
        if (existingItem) {
            existingItem.quantity = existingItem.quantity + 1;
            setSelectedItems([...selectedItems]);
            return;
        }

        setSelectedItems([...selectedItems, { ...item, quantity: 1 }]);
    };

    // Returns a new array excluding the item we want to remove
    const removeFromSelectedItems = (itemToRemove: Item) => {
        setSelectedItems(prevItems => 
            prevItems.filter(
                item => item !== itemToRemove
            )
        );
    };

    const createNewGroceryList = async () => {
        if (selectedItems.length == 0) return;
        setIsError(false);

        try {
            //  Create new GroceryList
            const newList = await createGroceryList(newListName);

            //  Create new Items and retrieve DB entities
            const dbItemList = await Promise.all(
                selectedItems.map(async item =>{
                    let imagePath: string | null = null;

                    if (item.imageUrl) {
                        imagePath = await ImageService.saveImageFromUrl(item.imageUrl);
                    }
                    return upsertItem({
                        sourceId: item.sourceId,
                        name: item.name,
                        imageUrl: item.imageUrl,
                        imagePath: imagePath,
                        selfCreated: item.selfCreated
                    })
                })
            );

            //  Create a new GroceryListEntry
            await Promise.all(
                dbItemList.map(item => addItemToList(newList.id, item.id))
            );

            //  Refresh UI & return to main screen
            await refreshLists();
            setNewListName('');
            navigator.navigate('MainListsScreen');
            
        } catch (err) {
            console.error("Failed to create new Grocery list", err);
            setErrorMessage("An error occurred while creating new grocery list.");
            setIsError(true);
        }
    }

    return (
        <View style={{ flex: 1 }}>
            {isError && 
                <ErrorToast message={errorMessage}/>
            }
            <ItemSearchbar 
                query={query}
                onQueryChange={setQuery}
            />
            {query.length === 0 ? (
                <SelectedListItems 
                    selectedItems={selectedItems} 
                    onRemove={removeFromSelectedItems}
                />
            ) : (
                <QueryResults
                    items={items}
                    selectedItems={selectedItems}
                    onItemClicked={addToSelectedItems}
                    isLoading={isLoading}
                    noItemsFound={noItemsFound}
                />
            )}
            <CreateListButton 
                isDisabled={isLoading || isError || selectedItems.length === 0}
                onClick={createNewGroceryList}
            />
        </View>
    );
}

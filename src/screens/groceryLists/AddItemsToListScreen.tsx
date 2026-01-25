import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { Item } from '../../models/domain/Item';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { GroceryListNav } from '../../navigation/stack/GroceryListNavigator';
import { createGroceryList } from '../../database/repositories/GroceryListRepository';
import { addItemToList, checkIfItemInList, updateQuantity } from '../../database/repositories/GroceryListEntryRepository';
import { upsertItem } from '../../database/repositories/ItemRepository';
import { ImageService } from '../../services/images/ImageService';
import { searchForItems, searchForItemsInDb } from '../../services/search/SearchService';
import { useNetworkContext } from '../../states/contexts/NetworkContext';
import { useGroceryListContext } from '../../states/contexts/GroceryListContext';
import CreateListButton from '../components/buttons/CreateListButton';
import ItemSearchbar from '../components/searchbars/ItemSearchbar';
import QueryResults from '../components/lists/QueryResults';
import SelectedListItems from '../components/lists/SelectedListItems';
import ErrorBanner from '../components/banners/ErrorBanner';
import OfflineBanner from '../components/banners/OfflineBanner';


export default function AddItemsToListScreen() {
    const navigator = useNavigation<GroceryListNav<'AddItemsToListScreen'>>();

    const [query, setQuery] = useState('');
    const prevQuery = useRef<string | null>(null);
    const [items, setItems] = useState<Item[]>([]);
    const [selectedItems, setSelectedItems] = useState<Item[]>([]);
    const [noItemsFound, setNoItemsFound] = useState(false);

    const { isOffline } = useNetworkContext();
    const {
        newListName,
        selectedList,
        refreshLists,
        refreshListItems,
        setNewListName,
        isLoading,
        setIsLoading,
        isError,
        setIsError,
        errorMessage,
        setErrorMessage
    } = useGroceryListContext();

    useEffect(() => {
        if (prevQuery.current === query) return;
        if (query.length < 2) return;
        
        const fetchItems = setTimeout(async () => {
            setIsLoading(true);
            setIsError(false);
            setNoItemsFound(false);
    
            try {
                if (isOffline) {
                    const result = await searchForItemsInDb(query);
                    if (result.length == 0) {
                        setNoItemsFound(true);
                    }

                    setItems(result);
                }
                else {
                    const result = await searchForItems(query);
                    
                    if (result.length == 0) {
                        setNoItemsFound(true);
                    }

                    setItems(result);
                }

            } catch (err) {
                setIsError(true);
                setNoItemsFound(true);
                setErrorMessage("An error occurred.");
                console.log("An error occurred while searching for query: ", err)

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
        setIsLoading(true);

        try {
            // If no list is selected, we are creating a new list
            if (!selectedList) {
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
                selectedItems.map(async selectedItem => {
                    const dbItem = dbItemList.find(
                    dbItem => dbItem.sourceId === selectedItem.sourceId
                    );

                    if (!dbItem) return;

                    await addItemToList(
                        newList.id,
                        dbItem.id,
                        selectedItem.quantity
                    );
                })
                );
                
                //  Refresh UI & return to main screen
                await refreshLists();
                navigator.navigate('MainListsScreen');

            // If a list is selected, we are adding items, not creating a new list
            } else {
                // Add items to database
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

                // Check if items already exists in in grocery list enty  
                await Promise.all(
                    dbItemList.map(async item => {
                        const existingEntry = await checkIfItemInList(selectedList.id, item.id);

                        if (existingEntry) {
                            // If item is already in list, increment quantity
                            const selectedItem = selectedItems.find(
                                si => si.sourceId === item.sourceId
                            );

                            const addedQuantity = selectedItem?.quantity ?? 1;

                            await updateQuantity(
                                existingEntry.id,
                                existingEntry.quantity + addedQuantity
                            );

                        } else {
                            // If item not in list, add new entry
                            const selectedItem = selectedItems.find(
                                si => si.sourceId === item.sourceId
                            );

                            const quantity = selectedItem?.quantity ?? 1;

                            await addItemToList(
                                selectedList.id,
                                item.id,
                                quantity
                            );
                        }
                    })
                );

                // Return to ListDetailScreen & don't forget to clear selected list when user exits 
                refreshListItems(selectedList.id);
                navigator.replace('ListDetailScreen');
            }

        } catch (err) {
            console.error("Failed to create new Grocery list", err);
            setErrorMessage("An error occurred while creating new grocery list.");
            setIsError(true);

        } finally {
            setIsLoading(false);
            setSelectedItems([]);
            setNewListName('');
        }
    };

    useFocusEffect(
        useCallback(() => {
            setSelectedItems([]);
        }, [])
    );

    return (
        <View style={{ flex: 1 }}>
            {isError && 
                <ErrorBanner message={errorMessage}/>
            }
            {isOffline &&
                <OfflineBanner isOffline={isOffline}/>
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
                isDisabled={isLoading || selectedItems.length === 0}
                action={selectedList ? "Add Items" : "Create"}
                onClick={createNewGroceryList}
            />
        </View>
    );
}

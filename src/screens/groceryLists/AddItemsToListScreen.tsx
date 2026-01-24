import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import CreateListButton from '../components/buttons/CreateListButton';
import ItemSearchbar from '../components/items/ItemSearchbar';
import QueryResults from '../components/items/QueryResults';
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
import { ImageService } from '../../services/images/ImageService';


export default function AddItemsToListScreen() {
    const navigator = useNavigation<GroceryListNav<'AddItemsToListScreen'>>();

    const [query, setQuery] = useState('');
    const prevQuery = useRef<string | null>(null);
    const [items, setItems] = useState<Item[]>([]);
    const [selectedItems, setSelectedItems] = useState<Item[]>([]);
    const [isError, setIsError] = useState(false);

    const {
        newListName,
        refreshLists,
        setNewListName,
        isLoading,
        setIsLoading
    } = useGroceryListContext();

    useEffect(() => {
        if (prevQuery.current == query) return;
        if (query.length < 2) return;
        
        const fetchItems = setTimeout(async () => {
            setIsLoading(true);
            setIsError(false);
    
            try {
                const result = await getQueryResults(query);
                setItems(mapDtoToItem(result));
            } catch (err) {
                setIsError(true);
            } finally {
                setIsLoading(false);
                prevQuery.current = query;
            }
    
        }, 1000);
        
        return () => clearTimeout(fetchItems);
    }, [query]);

    // When an item is clicked, add or remove it from the selectedItems list
    const toggleItemSelection = (item: Item) => {
        setSelectedItems(prev =>
            prev.some(i => i.id == item.id)
            ? prev.filter(i => i.id !== item.id)
            : [...prev, item]
        );
    };

    const createNewGroceryList = async () => {
        if (selectedItems.length === 0) return;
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
            setIsError(true);
        }
    }

    return (
        <View style={{ flex: 1 }}>
            <ItemSearchbar 
                query={query}
                onQueryChange={setQuery}
            />
            {query.length === 0 ? (
                <SelectedListItems selectedItems={selectedItems} />
            ) : (
                <QueryResults
                    items={items}
                    selectedItems={selectedItems}
                    onItemClicked={toggleItemSelection}
                    isLoading={isLoading}
                />
            )}
            <CreateListButton 
                isDisabled={isLoading || isError || selectedItems.length === 0}
                onClick={createNewGroceryList}
            />
        </View>
    );
}

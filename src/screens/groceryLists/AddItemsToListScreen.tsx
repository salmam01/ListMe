import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import CreateListButton from '../components/buttons/CreateListButton';
import ItemSearchbar from '../components/items/ItemSearchbar';
import QueryResults from '../components/items/QueryResults';
import { getQueryResults } from '../../services/api/ApiService';
import { Item } from '../../models/domain/Item';
import { mapDtoToItem } from '../../services/utils/Mapper';


export default function AddItemsToListScreen() {
    const [query, setQuery] = useState('');
    const prevQuery = useRef<string | null>(null);
    const [createList, setCreateList] = useState(false);
    const [items, setItems] = useState<Item[]>([]);
    const [selectedItems, setSelectedItems] = useState<Item[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);

    useEffect(() => {
        if (prevQuery.current == query) return;
        if (query.length < 2) return;
        setIsLoading(true);
        setIsError(false);

        const handler = setTimeout(async () => {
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
        
        return () => clearTimeout(handler);
    }, [query]);

    // When an item is clicked, add or remove it from the selectedItems list
    const toggleItemSelection = (item: Item) => {
        setSelectedItems(prev =>
            prev.some(i => i.id == item.id)
            ? prev.filter(i => i.id !== item.id)
            : [...prev, item]
        );
    };

    return (
   
        <View style={{ flex: 1 }}>
            <ItemSearchbar 
                query={query}
                onQueryChange={setQuery}>
            </ItemSearchbar>
            <QueryResults
                items={items}
                selectedItems={selectedItems}
                onItemClicked={toggleItemSelection}
                isLoading={isLoading}>
            </QueryResults>
            <CreateListButton 
                isDisabled={isLoading || isError}
                onClick={() => setCreateList(true)}>
            </CreateListButton>
        </View>

    );
}

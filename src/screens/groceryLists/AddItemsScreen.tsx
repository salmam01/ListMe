import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import CreateListButton from '../components/buttons/CreateListButton';
import ItemSearchbar from '../components/items/ItemSearchbar';
import QueryResults from '../components/items/QueryResults';
import { getQueryResults } from '../../services/api/ApiService';
import { Item } from '../../models/domain/Item';
import parseItemDto from '../../services/utils/Parser';
import Background from '../components/Background';


export default function AddItemsScreen() {
    const [query, setQuery] = useState('');
    const prevQuery = useRef<string | null>(null);
    const [createList, setCreateList] = useState(false);
    const [items, setItems] = useState<Item[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(false);

    useEffect(() => {
        if (prevQuery.current == query) return;
        if (query.length < 2) return;
        setIsLoading(true);
        setError(false);

        const handler = setTimeout(async () => {
            try {
                const result = await getQueryResults(query);
                setItems(parseItemDto(result));
            } catch (err) {
                setError(true);
            } finally {
                setIsLoading(false);
                prevQuery.current = query;
            }
        }, 1000);
        
        return () => clearTimeout(handler);
    }, [query]);

    return (
   
        <View style={{ flex: 1 }}>
            <ItemSearchbar 
                query={query}
                onQueryChange={setQuery}>
            </ItemSearchbar>
            <QueryResults
                items={items}
                onItemClicked={null}
                isLoading={isLoading}>
            </QueryResults>
            <CreateListButton 
                onClick={() => setCreateList(true)}>
            </CreateListButton>
        </View>

    );
}

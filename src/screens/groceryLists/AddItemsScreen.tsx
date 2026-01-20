import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import CreateListButton from '../components/buttons/CreateListButton';
import ItemSearchbar from '../components/items/ItemSearchbar';
import QueryResults from '../components/items/QueryResults';
import { getQueryResults } from '../../services/api/ApiService';
import { Item } from '../../models/domain/Item';
import parseItemDto from '../../services/utils/Parser';


export default function AddItemsScreen() {
    const [query, setQuery] = useState('');
    const [createList, setCreateList] = useState(false);
    const [items, setItems] = useState<Item[]>([]);

    useEffect(() => {
        if (query.length < 2) return;

        const fetchItems = async () => {
            try {
                const result = await getQueryResults(query);
                setItems(parseItemDto(result));
            } catch (error) {
                console.error(error);
            }
        };

        fetchItems();
    }, [query]);

    return (
        <View>
            <ItemSearchbar 
                query={query}
                onQueryChange={setQuery}>
            </ItemSearchbar>
            <QueryResults 
                items={items}
                onItemClicked={null}>
            </QueryResults>
            <CreateListButton 
                onClick={() => setCreateList(true)}>
            </CreateListButton>
        </View>
    );
}

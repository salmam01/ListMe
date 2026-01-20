import React, { useState } from 'react';
import { View } from 'react-native';
import CreateListButton from '../components/buttons/CreateListButton';
import ItemSearchbar from '../components/items/ItemSearchbar';
import QueryResults from '../components/items/QueryResults';


export default function AddItemsScreen() {
    const [query, setQuery] = useState('')
    const [create, setCreate] = useState(false)

    return (
        <View>
            <ItemSearchbar onQueryChange={setQuery}></ItemSearchbar>
            <QueryResults data={null}></QueryResults>
            <CreateListButton onClick={() => setCreate(true)}></CreateListButton>
        </View>
    );
}

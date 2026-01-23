import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import ItemsOverview from '../components/items/ItemsOverview';
import { Item } from '../../models/domain/Item';
import { getAllItems } from '../../database/repositories/ItemRepository';
import { mapEntitiesToItems } from '../../services/utils/EntityMapper';

export default function MainItemsScreen() {
    const [items, setItems] = useState<Item[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedItem, setSelectedItem] = useState<Item>();

    //  Get Items from Database
    useEffect(() => {
        setIsLoading(true);

        const fetchItems = async () => {
            const items = await getAllItems();
            setItems(mapEntitiesToItems(items));

            setIsLoading(false);
        };

        fetchItems();
    }, []);


    return (
        <View style={styles.container}>
            <ItemsOverview 
                isLoading={isLoading}
                onItemClicked={setSelectedItem}
                items={items}/>
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: 10,
  }
});
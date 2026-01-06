import React from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { GroceryList } from '../../../models/domain/GroceryList';
import { View } from 'react-native';

type Props = {
    groceryLists: [GroceryList];
    onGroceryListClick: () => void;
}

export default function GroceryLists({ groceryLists, onGroceryListClick }: Props) {
    return (
        <FlatList data={[
            {key: "Grocery List 1"},
            {key: "Grocery List 2"},
            {key: "Grocery List 3"}
        ]}
        renderItem={({item}) => 
            <Text 
              style={styles.item}
              onPress={onGroceryListClick}>
                {item.key}
            </Text>}
        />
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  item: {
    padding: 20,
    marginTop: 20,
    minWidth: 375,
    fontSize: 25,
    textAlign: 'center',
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    fontWeight: '500',
    borderWidth: 2,
    borderColor: '#B0B0B0',
    borderRadius: 50
  },
});

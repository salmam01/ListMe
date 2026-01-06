import React from 'react';
import { GroceryList } from '../../../models/domain/GroceryList';
import { FlatList, StyleSheet, Text, View } from 'react-native';

type Props = {
    groceryList: GroceryList;
    onItemClick: () => void
}

export default function GroceryList({ groceryList, onItemClick }: Props) {
    return (
        <View style={styles.container}>
            return (
                <FlatList data={[
                    {key: "Grocery List 1"},
                    {key: "Grocery List 2"},
                    {key: "Grocery List 3"}
                ]}
                renderItem={({item}) => 
                    <Text 
                        style={styles.item}
                        onPress={onItemClick}>
                        {item.key}
                    </Text>}
                />
            );
        </View>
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
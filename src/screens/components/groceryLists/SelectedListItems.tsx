import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Item } from '../../../models/domain/Item';
import { FlatList } from 'react-native';

type Props = {
  selectedItems: Item[];
};

export default function SelectedListItems({ selectedItems }: Props) {
    return (
        <FlatList 
            data={selectedItems}
            renderItem={({ item }) => 
            <Text 
                style={styles.item}>
                  {item.name}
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
  loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center'
  },
  placeholderText: {
    fontSize: 20,
    fontStyle: 'italic',
    padding: 20,
    color: '#cfcccc',
    textAlign: 'center'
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
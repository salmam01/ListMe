import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Item } from '../../../models/domain/Item';
import { FlatList } from 'react-native';
import ActionButton from '../buttons/ActionButton';

type Props = {
  selectedItems: Item[];
  onRemove: (item: Item) => void;
};

export default function SelectedListItems({ selectedItems, onRemove: onDelete }: Props) {
    return (
      <FlatList 
          data={selectedItems}
          renderItem={({ item }) => 
          <View style={styles.itemContainer}>
            <Image 
              source={
                item.imageUrl
                  ? { uri: item.imageUrl } 
                  : require("../../../assets/Placeholder.png")
              }
              style={styles.image}
              resizeMode="contain"
            />
            <View style={styles.textContainer}>
              <Text style={styles.itemName}>
                {item.name}
              </Text>
              <Text
                style={styles.quantityText}>
                Quantity: {item.quantity}
              </Text>
            </View>
            <ActionButton
              style={styles.deleteButton}
              action='delete'
              onClick={() => onDelete(item)}
            />  
          </View>
        }
        />
    );
}

const styles = StyleSheet.create({
  itemContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    minWidth: '90%',
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#B0B0B0',
    borderRadius: 50,
    marginVertical: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  image: {
    width: 50,
    height: 50,
    marginRight: 10,
    borderRadius: 25
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  itemName: {
    fontSize: 18,
    fontWeight: '500',
  },
  quantityText: {
    fontSize: 14,
    color: '#555',
  },
  deleteButton: {
    marginLeft: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FE9F4D',
    justifyContent: 'center',
    alignItems: 'center',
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
  }
});
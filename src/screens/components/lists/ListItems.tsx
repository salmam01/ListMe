import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import ActionButton from '../buttons/ActionButton';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Image } from 'react-native';
import { ItemEntry } from '../../../models/domain/GroceryListEntry';


type Props = {
    items: ItemEntry[];
    onPurchasedToggle: (itemId: number) => void;
    increaseQuantity: (item: ItemEntry) => void;
    decreaseQuantity: (item: ItemEntry) => void;
    onDelete: (itemId: number) => void;
};

export default function ListItems({ items, onPurchasedToggle, increaseQuantity, decreaseQuantity, onDelete }: Props) {
    if (items.length == 0) {
        return (
            <View style={styles.container}>
                <Text style={styles.placeholderText}>
                    No items in grocery list. Click "+" to add some!
                </Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList 
                data={items}
                scrollEnabled={true}
                keyExtractor={(item) => item.entryId.toString()}
                extraData={items}
                contentContainerStyle={{
                    paddingTop: 20,
                    paddingBottom: 90
                }}
                renderItem={({ item }) => 
                    <View style={
                        [styles.itemContainer, item.purchased && styles.itemContainerPurchased]
                    }>
                        <TouchableOpacity onPress={() => onPurchasedToggle(item.entryId)}>
                            <Icon
                                name={item.purchased ? 'check-box' : 'check-box-outline-blank'}
                                size={40}
                                color="#4CAF50"
                                style={styles.checkmark}
                            />
                        </TouchableOpacity>
                        
                        {/* TODO: Add item image path here */}
                        <Image
                            source={
                                item.imagePath
                                    ? { uri: item.imagePath } 
                                    : require("../../../assets/Placeholder.png")
                            }
                            style={styles.image}
                            resizeMode="contain"
                        />

                        <View style={styles.textContainer}>
                            <Text style={styles.itemName}>
                                {item.name}
                            </Text>

                            <View style={styles.quantityContainer}>
                                <Text
                                    style={styles.quantityText}>
                                    Quantity: {item.quantity}
                                </Text>
                                <ActionButton 
                                    action='add'
                                    style={styles.increaseQuantityButton}
                                    textStyle={styles.quantityButtonText}
                                    onClick={() => increaseQuantity(item)}
                                />
                                <ActionButton 
                                    action='remove'
                                    style={styles.decreaseQuantityButton}
                                    textStyle={styles.quantityButtonText}
                                    onClick={() => decreaseQuantity(item)}
                                />
                            </View>
                        </View>

                        <ActionButton
                            style={styles.deleteButton}
                            action='delete'
                            onClick={() => onDelete(item.entryId)}
                        />
                    </View>
                }/>
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    minWidth: '95%',
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#B0B0B0',
    borderRadius: 50,
    marginVertical: 10,
    paddingHorizontal: 10,
    paddingVertical: 12
  },
  itemContainerPurchased: {
    backgroundColor: '#666666',
    borderColor: '#8b8b8b'
  },
  checkmark: {
    marginRight: 5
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
  placeholderText: {
    fontSize: 20,
    fontStyle: 'italic',
    padding: 20,
    color: '#cfcccc',
    textAlign: 'center',
  },
  quantityContainer: {
    flexDirection: 'row',
    marginTop: 5,
    alignItems: 'center'
  },
  increaseQuantityButton: {
    height: 20,
    width: 20,
    marginLeft: 15,
    marginRight: 5,
    backgroundColor: '#4CAF50'
  },
  decreaseQuantityButton: {
    height: 20,
    width: 20,
    backgroundColor: '#F44336'
  },
  quantityButtonText: {
    fontSize: 15
  },
  image: {
    width: 50,
    height: 50,
    marginRight: 10
  }
});

import React from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { Item } from '../../../models/domain/Item';
import { Image } from 'react-native';

type Props = {
  isLoading: boolean;
  items: Item[];
  showImage?: boolean;
  onItemClicked: (item: Item) => void;
}

export default function ItemsOverview({ isLoading, items, showImage, onItemClicked }: Props) {
  if (isLoading) {
    return (
        <View style={styles.loadingContainer}>
            <ActivityIndicator size={'large'} color={'#5500dc'}/>
        </View>
    );
  }
  
  if (items.length == 0 || items == undefined) {
    return (
      <View style={styles.container}>
        <Text style={styles.placeholderText}>
          No Items available. Click "+" to create one!
        </Text>
      </View>
    );
  }
  
  return (
    <FlatList 
      data={items}
      renderItem={({item}) => 
        <View style={styles.itemContainer}>
          <Image
            source={
              item.imagePath
                ? { uri: item.imagePath } 
                : require("../../../assets/Placeholder.png")
            }
            style={styles.image}
            resizeMode="contain"
          />
          <Text 
            style={styles.itemName}
            onPress={() => onItemClicked(item)}>
              {item.name}
          </Text>
        </View>}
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
  itemName: {
    fontSize: 18,
    fontWeight: '400'
  },
  image: {
    width: 50,
    height: 50,
    marginRight: 10
  }
});

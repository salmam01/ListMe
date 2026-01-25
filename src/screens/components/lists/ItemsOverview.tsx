import React from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { Item } from '../../../models/domain/Item';
import { Image } from 'react-native';

type Props = {
  isLoading: boolean;
  data: Item[];
  showImage?: boolean;
  onItemClicked: (item: Item) => void;
}

export default function ItemsOverview({ isLoading, data: items, showImage, onItemClicked }: Props) {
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
    <View style={styles.container}>
      <FlatList 
        data={items}
        scrollEnabled={true}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{
          paddingTop: 20,
          paddingBottom: 90
        }}
        extraData={items}
        renderItem={({item}) => 
          <View style={styles.itemContainer}>
            {showImage && <Image
              source={
                item.imagePath
                  ? { uri: item.imagePath } 
                  : require("../../../assets/Placeholder.png")
              }
              style={styles.image}
              resizeMode="contain"
            />}
            <Text 
              style={styles.itemName}
              onPress={() => onItemClicked(item)}>
                {item.name}
            </Text>
          </View>}
        />
      </View>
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
    width: '95%',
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
    marginHorizontal: 5,
    fontSize: 18,
    fontWeight: '500'
  },
  image: {
    width: 50,
    height: 50,
    marginHorizontal: 5
  }
});

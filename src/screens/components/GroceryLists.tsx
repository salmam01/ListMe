import React from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';

type Props = {

}

export default function GroceryList(Props) {
    return (
        <FlatList data={[
            {key: 'Grocery List 1'},
            {key: 'Grocery List 2'},
            {key: 'Grocery List 3'}
        ]}
        renderItem={({item}) => <Text style={styles.item}>{item.key}</Text>}
        />
    );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 22,
  },
  item: {
    padding: 10,
    fontSize: 18,
    height: 44,
  },
});

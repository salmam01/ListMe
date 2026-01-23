import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GroceryList } from '../../../models/domain/GroceryList';
import { TouchableOpacity } from 'react-native';

type Props = {
  list: GroceryList;
  onEdit?: () => void;
  onDelete?: () => void;
}

export default function ListDetails( { list, onEdit, onDelete }: Props) {
  return (
    <View style={styles.container}>
      <Text>{list.name}</Text>
      <TouchableOpacity
        onPress={() => onEdit()}>
          Edit
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete()}>
          Delete 
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 18,
  },
  deleteButton: {
    padding: 4,
  },
});
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GroceryList } from '../../models/domain/GroceryList';
import ActionButton from './buttons/ActionButton';

type Props = {
  list: GroceryList;
  onEdit: () => void;
  onDelete: () => void;
};

export default function ListDetails( { list, onEdit, onDelete }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {list?.name}
      </Text>
      <View style={styles.buttonContainer}>
        <ActionButton 
          action='edit'
          onClick={onEdit}/>
        <ActionButton 
          action='delete'
          onClick={onDelete}/>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    width: '100%',
    maxHeight: '10%',
    alignItems: 'center',
    backgroundColor: '#fff',
    justifyContent: 'space-between'
  },
  buttonContainer: {
    alignContent: 'center',
    flexDirection: 'row',
    margin: 20
  },
  title: {
    textAlign: 'left',
    fontWeight: '600',
    fontSize: 25,
    marginHorizontal: 30
  }
});
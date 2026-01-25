import { View, Text, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { GroceryListNav } from "../../navigation/stack/GroceryListNavigator";
import { useGroceryListContext } from '../../states/contexts/GroceryListContext';
import CreateListButton from "../components/buttons/CreateListButton";
import ListNameForm from "../components/forms/ListNameForm";
import { useEffect } from "react";


export default function NewListScreen() {
  const navigator = useNavigation<GroceryListNav<'NewListScreen'>>();

  const {
    newListName,
    setNewListName,
    selectedList,
    setSelectedList,
    listItems,
    setListItems
  } = useGroceryListContext();

  const resetStates = () => {
    if (selectedList) {
      setSelectedList(undefined);
    }
    setListItems([]);

    navigator.navigate('AddItemsToListScreen');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create new Grocery List</Text>
      <ListNameForm 
        name={newListName} 
        onChangeName={setNewListName}  
      />
      <CreateListButton 
        isDisabled={newListName.length <= 0}
        action="Create"
        onClick={resetStates}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 10,
    padding: 10,
    borderRadius: 10,
  },
  title: {
    fontSize: 30,
    fontWeight: "600",
    margin: 5,
    color: "#FE9F4D",
    textAlign: "center",
  },
});

import { Alert, StyleSheet, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useItemContext } from "../../states/contexts/ItemContext";
import { ItemStackNav } from "../../navigation/stack/ItemStackNavigator";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useEffect, useRef, useState } from "react";
import ActionButton from "../components/buttons/ActionButton";
import { deleteAllItems } from "../../database/repositories/ItemRepository";
import ErrorBanner from "../components/banners/ErrorBanner";
import ItemsOverview from "../components/lists/ItemsOverview";
import { Item } from "../../models/domain/Item";
import { searchForItemsInDb } from "../../services/search/SearchService";
import ItemSearchbar from "../components/searchbars/ItemSearchbar";


export default function MainItemsScreen() {
  const navigator = useNavigation<ItemStackNav<"MainItemsScreen">>();
  const {
    items,
    isLoading,
    refreshItems,
    setSelectedItem,
    isError,
    setIsError,
    errorMessage,
    setErrorMessage,
    setIsLoading
  } = useItemContext();

  const [query, setQuery] = useState("");
  const prevQuery = useRef<string | null>(null);
  const [noItemsFound, setNoItemsFound] = useState(false);
  const [queryResults, setQueryResults] = useState<Item[]>([]);

  useFocusEffect(
    useCallback(() => {
      refreshItems();
    }, []),
  );

  useEffect(() => {
    if (prevQuery.current === query) return;
    if (query.length < 2) return;
      
    const fetchItems = setTimeout(async () => {
      setIsLoading(true);
      setIsError(false);
      setNoItemsFound(false);

      try {
        const result = await searchForItemsInDb(query);
        
        if (result.length === 0) {
            setNoItemsFound(true);
        }

        setQueryResults(result);

      } catch (err) {
        setIsError(true);
        setNoItemsFound(true);
        setErrorMessage("An error occurred.");
        console.log("An error occurred while searching for items: ", err);

      } finally {
        setIsLoading(false);
        prevQuery.current = query;
      }

    }, 500);
    
    return () => clearTimeout(fetchItems);
  }, [query]);

  const deleteAllItemsFromDb = async () => {
    setIsError(false);

    Alert.alert(
      "Delete All Items",
      "Are you sure you want to delete all items?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteAllItems();
              refreshItems();
            } catch (err) {
              console.error("Failed to delete all items from database: ", err);
              setErrorMessage("An error occurred.");
              setIsError(true);
            }
          },
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      {isError && <ErrorBanner message={errorMessage} />}
      
      <ItemSearchbar
        query={query}
        onQueryChange={setQuery}
      />
      {query.length === 0 ? ( 
        <ItemsOverview
          isLoading={isLoading}
          data={items}
          showImage={true}
          onItemClicked={(item) => {
            setSelectedItem(item);
            navigator.navigate("ItemDetailScreen");
          }}
        />
      ) : (
        <ItemsOverview
          isLoading={isLoading}
          data={queryResults}
          showImage={true}
          noItemsFound={noItemsFound}
          onItemClicked={(item) => {
            setSelectedItem(item);
            navigator.navigate("ItemDetailScreen");
          }}
        />
      )}

      <ItemsOverview
        isLoading={isLoading}
        data={items}
        showImage={true}
        onItemClicked={(item) => {
          setSelectedItem(item);
          navigator.navigate("ItemDetailScreen");
        }}
      />

      <ActionButton
        style={[styles.actionButton, styles.deleteButton]}
        action="delete"
        onClick={deleteAllItemsFromDb}
      />
      <ActionButton
        style={[styles.actionButton, styles.addButton]}
        action="add"
        onClick={() => navigator.navigate("CreateItemScreen")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 10,
  },
  actionButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#FE9F4D",
    justifyContent: "center",
    alignItems: "center",
  },
  deleteButton: {
    position: "absolute",
    bottom: 20,
    left: 20,
  },
  addButton: {
    position: "absolute",
    bottom: 20,
    right: 20,
  },
});

import { searchForAllItems, searchForSelfCreatedItems } from "../../database/repositories/ItemRepository";
import { Item } from "../../models/domain/Item";
import { getQueryResults } from "../api/ApiService";
import { mapDtoToItem } from "../utils/DtoMapper";
import { mapEntitiesToItems } from "../utils/EntityMapper";

export async function searchForItems(query: string): Promise<Item[]> {
    console.log("Incoming query: ", query);

    try {
        // Fetch query results from API
        const apitems = await getQueryResults(query) ?? { products: [] };
        const mappedApiItems = mapDtoToItem(apitems.products ?? []) ?? [];

        if (mappedApiItems.length === 0) {
            console.warn("API unavailable, using offline DB results only.");
        }
    
        // Fetch only self-created results from Database
        const dbItems = await searchForSelfCreatedItems(query) ?? [];
        const mappedDbItems = mapEntitiesToItems(dbItems) ?? [];

        if (mappedDbItems.length === 0) {
            console.log("No items found in database.");
        }

        // Combine search results & sort them alphabetically
        const combinedResults = mappedApiItems.concat(mappedDbItems);

        return combinedResults.sort((a, b) => {
            const nameA = a.name ?? '';
            const nameB = b.name ?? '';

            return nameA.toLocaleLowerCase().localeCompare(nameB.toLocaleLowerCase());
        });

    } catch (err) {
        console.error("Failed to search for query: ", err);
        throw err;
    }
}

export async function searchForItemsInDb(query: string): Promise<Item[]> {
    console.log("Incoming query: ", query);

    try {
        const dbItems = await searchForAllItems(query) ?? [];
        const mappedDbItems = mapEntitiesToItems(dbItems) ?? [];

        if (mappedDbItems.length === 0) {
            console.log("No items found in database.");
        }

        return mappedDbItems.sort((a, b) => 
            a.name.toLocaleLowerCase().localeCompare(b.name.toLocaleLowerCase())
        );
    } catch (err) {
        console.error("Failed to search for query: ", err);
        throw err;
    }
}
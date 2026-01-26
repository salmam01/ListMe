import { searchForAllItems, searchForSelfCreatedItems } from "../../database/repositories/ItemRepository";
import { Item } from "../../models/domain/Item";
import { Product } from "../../models/dto/Product";
import { getQueryResults } from "../api/ApiService";
import { mapDtoToItem } from "../utils/DtoMapper";
import { mapEntitiesToItems } from "../utils/EntityMapper";

export async function searchForItems(query: string): Promise<Item[]> {
    console.log("Incoming query: ", query);

    let mappedApiItems: Item[] = [];
    try {
        // Fetch query results from API
        const apitems = await getQueryResults(query);

        // Check if the items returned from API are valid
        const validApiItems = (apitems.products ?? []).filter(item => {
            const isValid = isValidApiItem(item);

            if (!isValid) {
                console.warn("Invalid API item skipped:", item);
            }

            return isValid;
        });

        mappedApiItems = mapDtoToItem(validApiItems ?? []);

    // If API throws, fallback to DB only
    } catch (err) {
        console.error("API failed to search for query, falling back to database: ", err);
        
        return await searchForItemsInDb(query);
    }

    if (mappedApiItems.length === 0) {
        console.log("API returned no results matching query.");
    }
    
    const dbItems = await searchForSelfCreatedItems(query) ?? [];
    console.log("Raw DB items: ", dbItems);
    const mappedDbItems = mapEntitiesToItems(dbItems) ?? [];
    console.log("Mapped DB items: ", mappedDbItems);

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

function isValidApiItem (item: Product): boolean {
    return (
        item !== null &&
        typeof item.code === "string" &&
        item.code.length > 0 &&
        typeof item.product_name === "string" &&
        item.product_name.trim().length > 0
    );
}
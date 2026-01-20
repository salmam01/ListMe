import { ProductList } from "../../models/dto/ProductList";

const baseUrl = "https://world.openfoodfacts.org/api/v2/";

export async function getQueryResults(query: string): Promise<ProductList> {
    const fields = "code,product_name,image_small_url";
    const url = `${baseUrl}search?query=${encodeURIComponent(query)}&fields=${fields}`;

    const response = await fetch(url, {
        method: 'GET',
        headers: {
            "User-Agent": "ListMe/1.0 (email)" // REMOVE FOR PUSH
        }
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch query results: ${response.status}`);
    }

    return response.json();
}
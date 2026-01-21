import { ProductList } from "../../models/dto/ProductList";

const baseUrl = "https://at.openfoodfacts.org/api/v2/";

export async function getQueryResults(query: string): Promise<ProductList> {
    const fields = "code,product_name,image_small_url";
    const countries = "austria";
    const language = "en";

    console.log(query);

    const url = `${baseUrl}search?query=${encodeURIComponent(query)}
                &query=${query}
                &categories_tags_en=${query}
                &fields=${fields}
                &countries_tags_en=${countries}
                &lc=${language}
                &page=1
                &page_size=10`;

    const response = await fetch(url, {
        method: 'GET',
        headers: {
            "User-Agent": "ListMe/1.0 (email)"
        }
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch query results: ${response.status}`);
    }
    
    return response.json();
}

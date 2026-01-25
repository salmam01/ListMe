import { ProductList } from "../../models/dto/ProductList";

const baseUrl = "https://at.openfoodfacts.org/api/v2/";

export async function getQueryResults(query: string): Promise<ProductList> {
    try {
        const params = new URLSearchParams({
            search_terms: query,
            categories_tags_en: query,
            fields: "code,product_name,image_small_url,image_url",
            countries_tags_en: "austria",
            lc: "en",
            page: "1",
            page_size: "10",
        });
        const url = `${baseUrl}search?${params.toString()}`;

        const response = await fetch(url, {
            method: 'GET',
            headers: {
                "User-Agent": "ListMe/1.0 (email)"
            }
        });

        if (!response.ok) {
            console.error("Failed to fetch query results: ", response.status);
            throw new Error(`API error occurred: ${response.status}`);
        }

        return response.json();
    } catch (err) {
        console.error("Failed to fetch query results: ", err);
        throw err;
    }
}

import { Item } from "../../models/domain/Item";
import { ProductList } from "../../models/dto/ProductList";

//  Gets called for temporarily storing Items from API 
export function mapDtoToItem(productList: ProductList): Item[] {
    return productList.products.map(product => ({
        id: undefined,
        sourceId: product.code,
        name: product.product_name,
        imageUrl: product.image_small_url ?? undefined,
        selfCreated: false
    }));
}
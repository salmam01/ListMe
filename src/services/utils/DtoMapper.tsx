import { Item } from "../../models/domain/Item";
import { Product } from "../../models/dto/Product";

//  Gets called for temporarily storing Items from API 
export function mapDtoToItem(products: Product[]): Item[] {
    return products.map(product => ({
        id: undefined,
        sourceId: product.code,
        name: product.product_name,
        imageUrl: product.image_small_url ?? undefined,
        selfCreated: false
    }));
}
import { Item } from "../../models/domain/Item";
import { ProductList } from "../../models/dto/ProductList";

export default function parseItemDto(productList: ProductList): Item[] {
    return productList.products.map(product => ({
        id: product.code,   // TODO: change later
        sourceId: product.code,
        name: product.product_name,
        image: product.image_small_url
    }));
}
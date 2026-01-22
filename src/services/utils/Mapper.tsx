import { GroceryListEntity } from "../../database/entities/GroceryListEntity";
import { GroceryList } from "../../models/domain/GroceryList";
import { Item } from "../../models/domain/Item";
import { ProductList } from "../../models/dto/ProductList";

export function mapDtoToItem(productList: ProductList): Item[] {
    return productList.products.map(product => ({
        id: product.code,   // TODO: change later
        sourceId: product.code,
        name: product.product_name,
        image: product.image_small_url
    }));
}

export function mapEntitiesToGroceryLists(entities: GroceryListEntity[]): GroceryList[] {
    return entities.map(entity => ({
        id: entity.id.toString(),
        name: entity.name,
        items: []
    }));
}
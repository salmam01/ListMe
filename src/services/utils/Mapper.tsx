import { GroceryListEntity } from "../../database/entities/GroceryListEntity";
import { ItemEntity } from "../../database/entities/ItemEntity";
import { GroceryList } from "../../models/domain/GroceryList";
import { Item } from "../../models/domain/Item";
import { ProductList } from "../../models/dto/ProductList";

export function mapDtoToItem(productList: ProductList): Item[] {
    return productList.products.map(product => ({
        id: product.code,   // TODO: change later
        sourceId: product.code,
        name: product.product_name,
        image: product.image_small_url ?? undefined
    }));
}

export function mapEntitiesToGroceryLists(entities: GroceryListEntity[]): GroceryList[] {
    return entities.map(entity => ({
        id: entity.id.toString(),
        name: entity.name,
        items: []
    }));
}

export function mapEntitiesToItems(entities: ItemEntity[]): Item[] {
    return entities.map(entity => ({
        id: entity.id.toString(),
        sourceId: entity.apiId ?? entity.id.toString(),
        name: entity.name,
        image: entity.imagePath ?? entity.imageUrl ?? undefined,
        selfCreated: !!entity.selfCreated
    }));
}
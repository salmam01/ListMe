import { mapDtoToItem } from "../../services/utils/DtoMapper";
import { Product } from "../../models/dto/Product";

describe("DtoMapper - mapDtoToItem", () => {
  it("maps Product[] to Item[] correctly", () => {
    const products: Product[] = [
      {
        code: "123",
        product_name: "Apple",
        image_small_url: "img.jpg",
      },
    ];

    const result = mapDtoToItem(products);

    expect(result).toEqual([
      {
        id: undefined,
        sourceId: "123",
        name: "Apple",
        imageUrl: "img.jpg",
        selfCreated: false,
      },
    ]);
  });

  it("sets imageUrl to undefined when image_small_url is missing", () => {
    const products: Product[] = [
      {
        code: "456",
        product_name: "Banana",
      },
    ];

    const result = mapDtoToItem(products);

    expect(result[0].imageUrl).toBeUndefined();
  });

  it("returns empty array when product array is empty", () => {
    const products: Product[] = [];

    const result = mapDtoToItem(products);

    expect(result).toEqual([]);
  });
});

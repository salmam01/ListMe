import { mapDtoToItem } from "../../services/utils/DtoMapper";
import { ProductList } from "../../models/dto/ProductList";

describe("DtoMapper - mapDtoToItem", () => {
  it("maps ProductList to Item[] correctly", () => {
    const dto: ProductList = {
      count: 1,
      page: 1,
      page_count: 1,
      page_size: 10,
      products: [
        {
          code: "123",
          product_name: "Apple",
          image_small_url: "img.jpg",
        },
      ],
    };

    const result = mapDtoToItem(dto);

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
    const dto: ProductList = {
      count: 1,
      page: 1,
      page_count: 1,
      page_size: 10,
      products: [
        {
          code: "456",
          product_name: "Banana",
        },
      ],
    };

    const result = mapDtoToItem(dto);

    expect(result[0].imageUrl).toBeUndefined();
  });

  it("returns empty array when products list is empty", () => {
    const dto: ProductList = {
      count: 0,
      page: 1,
      page_count: 0,
      page_size: 10,
      products: [],
    };

    const result = mapDtoToItem(dto);

    expect(result).toEqual([]);
  });
});

import { getQueryResults } from "../../services/api/ApiService";
import { ProductList } from "../../models/dto/ProductList";

describe("getQueryResults()", () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });


  // -------------------- Test Cases ---------------- //
  test("calls fetch with correct URL and returns data", async () => {
    const mockResponse: ProductList = {
      count: 1,
      page: 1,
      page_count: 1,
      page_size: 10,
      products: [
        {
          code: "123",
          product_name: "Test Product",
          image_small_url: "http://image.test",
        },
      ],
    };

    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse,
    });

    const result = await getQueryResults("milk");

    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining("query=milk"),
      expect.objectContaining({
        method: "GET",
      })
    );

    expect(result).toEqual(mockResponse);
  });

  // -------------------- Test Cases ---------------- //
  test("throws error when response is not ok", async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 500,
    });

    await expect(getQueryResults("milk")).rejects.toThrow(
      "Failed to fetch query results: 500"
    );
  });
});

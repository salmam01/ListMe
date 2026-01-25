import { getQueryResults } from "../../services/api/ApiService";
import { ProductList } from "../../models/dto/ProductList";

describe("getQueryResults", () => {
  let mockFetch: jest.Mock;

  describe("getQueryResults", () => {
    let mockFetch: jest.Mock;

    beforeEach(() => {
      mockFetch = jest.fn();
      (global as any).fetch = mockFetch;
      jest.clearAllMocks();
      mockFetch = jest.fn();
      (global as any).fetch = mockFetch;
      jest.clearAllMocks();
    });

    it("should call fetch with correct URL and headers", async () => {
      const mockResponse: ProductList = {
        count: 1,
        page: 1,
        page_count: 1,
        page_size: 10,
        products: [],
      };

      mockFetch.mockResolvedValue({
        ok: true,
        json: async () => mockResponse,
      });

      await getQueryResults("apple");

      expect(mockFetch).toHaveBeenCalledTimes(1);

      const calledUrl = mockFetch.mock.calls[0][0] as string;
      const options = mockFetch.mock.calls[0][1];

      expect(calledUrl).toContain("search_terms=apple");
      expect(calledUrl).toContain("countries_tags_en=austria");

      expect(options).toEqual({
        method: "GET",
        headers: {
          "User-Agent": "ListMe/1.0 (email)",
        },
      });
    });

    it("should return ProductList when response is ok", async () => {
      it("should call fetch with correct URL and headers", async () => {
        const mockResponse: ProductList = {
          count: 1,
          page: 1,
          page_count: 1,
          page_size: 10,
          products: [],
        };

        mockFetch.mockResolvedValue({
          ok: true,
          json: async () => mockResponse,
        });

        await getQueryResults("apple");

        expect(mockFetch).toHaveBeenCalledTimes(1);

        const calledUrl = mockFetch.mock.calls[0][0] as string;
        const options = mockFetch.mock.calls[0][1];

        expect(calledUrl).toContain("search_terms=apple");
        expect(calledUrl).toContain("countries_tags_en=austria");

        expect(options).toEqual({
          method: "GET",
          headers: {
            "User-Agent": "ListMe/1.0 (email)",
          },
        });
      });

      it("should return ProductList when response is ok", async () => {
        const mockResponse: ProductList = {
          count: 1,
          page: 1,
          page_count: 1,
          page_size: 10,
          products: [
            {
              code: "123",
              product_name: "Apple Juice",
              image_small_url: "img.jpg",
              product_name: "Apple Juice",
              image_small_url: "img.jpg",
            },
          ],
        };

        mockFetch.mockResolvedValue({
          mockFetch.mockResolvedValue({
            ok: true,
            json: async () => mockResponse,
          });

          const result = await getQueryResults("apple");
          const result = await getQueryResults("apple");

          expect(result).toEqual(mockResponse);
        });

        it("returns null when response is not ok", async () => {
          mockFetch.mockResolvedValue({
            ok: false,
            status: 500,
          });

          const result = await getQueryResults("apple");

          expect(result).toBeNull();
        });

        it("returns null when fetch throws error", async () => {
          mockFetch.mockRejectedValue(new Error("Network error"));

          const result = await getQueryResults("apple");

          expect(result).toBeNull();
        });

        it("should propagate fetch errors", async () => {
          mockFetch.mockRejectedValue(new Error("Network error"));

          await expect(getQueryResults("apple")).rejects.toThrow("Network error");
        });
      });
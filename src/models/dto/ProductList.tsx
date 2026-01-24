import { Product } from "./Product";

export type ProductList = {
    count: number;
    page: number;
    page_count: number;
    page_size: number;
    products: Product[];
};
import { baseApi } from "../baseApiSlice";

// Types
export interface Product {
  id: number;
  name: string;
  hasDiscount: boolean;
  categoryId: number;
  category?: string | null;
  price: number;
}

// inject endpoints
export const productApiSlice = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      query: () => ({
        url: "/products",
        method: "GET",
      }),
    }),

    getProduct: builder.query<Product, number>({
        query: (id) => ({
          url: `/products/${id}`,
          method: "GET",
        }),
      }),
  }),
});

export const { useGetProductsQuery, useGetProductQuery } = productApiSlice;
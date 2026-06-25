import { baseApi } from "../baseApiSlice";

// API response wrapper type
interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// Types
export interface Product {
  id: number;
  name: string;
  hasDiscount: boolean;
  categoryId: number;
  category?: string | null;
  price: number;
  size?: number | null;
  warranty?: boolean | null;
  brand?: string | null;
  imageUrl?: string | null;
}

// inject endpoints
export const productApiSlice = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      query: () => ({
        url: "/products",
        method: "GET",
      }),
      transformResponse: (response: ApiResponse<Product[]>) => response.data,
    }),

    getProductById: builder.query<Product, number>({
      query: (id) => ({
        url: `/products/${id}`,
        method: "GET",
      }),
      transformResponse: (response: ApiResponse<Product>) => response.data,
    }),
  }),
});

export const { useGetProductsQuery, useGetProductByIdQuery } = productApiSlice;

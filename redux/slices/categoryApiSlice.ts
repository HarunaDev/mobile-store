import { baseApi } from "../baseApiSlice";

// API response wrapper type
interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// Minimal category type based on API response
export interface Category {
  id: number;
  name: string;
}

// inject endpoints
export const categoryApiSlice = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCategories: builder.query<Category[], void>({
      query: () => ({
        url: "/categories",
        method: "GET",
      }),
      transformResponse: (response: ApiResponse<Category[]>) => response.data,
    }),
    getCategoriesById: builder.query<Category, number>({
      query: (id) => ({
        url: `/categories${id}`,
        method: "GET",
      }),
      transformResponse: (response: ApiResponse<Category>) => response.data,
    }),
  }),
});

export const { useGetCategoriesQuery, useGetCategoriesByIdQuery } =
  categoryApiSlice;

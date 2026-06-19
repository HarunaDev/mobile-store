import { baseApi } from "../baseApiSlice";

// Types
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
    }),
  }),
});

export const { useGetCategoriesQuery } = categoryApiSlice;
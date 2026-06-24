import { baseApi } from "../baseApiSlice";

// Types
export interface User {
  id: number;
  userName: string;
  email: string;
}

// inject endpoints
export const userApiSlice = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUsers: builder.query<User[], void>({
      query: () => ({
        url: "/users",
        method: "GET",
      }),
    }),

    getUser: builder.query<User, number>({
        query: (id) => ({
          url: `/users/${id}`,
          method: "GET",
        }),
      }),
  }),
});

export const { useGetUsersQuery, useGetUserQuery } = userApiSlice;
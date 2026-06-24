import { baseApi } from "../baseApiSlice";

// Types
export interface User {
  id: string;
  userName: string;
  email: string;
}

export interface GetUserResponse {
  success: boolean;
  message: string;
  data: User;
}

// inject endpoints
export const userApiSlice = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUser: builder.query<User, string>({
      query: (id) => ({
        url: `/users/${id}`,
        method: "GET",
      }),

    transformResponse: (
        response: GetUserResponse
      ): User => response.data,
    }),

  }),
});

export const { useGetUserQuery } = userApiSlice;

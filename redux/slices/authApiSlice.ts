import { baseApi } from "../baseApiSlice";

// Types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  userName: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
}

// inject endpoints
export const authApiSlice = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, LoginRequest>({
      query: (body) => ({
        url: "/auth/login",
        method: "POST",
        body,
      }),
    }),

    register: builder.mutation<void, RegisterRequest>({
        query: (body) => ({
            url: "/auth/register",
            method: "POST",
            body,
        }),
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApiSlice;
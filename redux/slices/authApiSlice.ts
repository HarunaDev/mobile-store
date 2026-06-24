import { AuthResponse, LoginRequest, RegisterRequest } from "@/types/auth";
import { baseApi } from "../baseApiSlice";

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
import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { logOut, setTokens } from "./appSlice";
import type { RootState } from "./store";

const BASE_URL = process.env.EXPO_PUBLIC_API_URL;

// base query with header
const rawBaseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    const state = getState() as RootState;
    const token = state.app.user?.accessToken;

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    headers.set("Content-Type", "application/json");
    return headers;
  },
});

// 🔹 Re-auth wrapper
const baseQueryWithReauth: BaseQueryFn<
  FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const state = api.getState() as RootState;

  let result = await rawBaseQuery(args, api, extraOptions);

  // 🔁 If unauthorized → try refresh
  if (result.error?.status === 401) {
    const refreshToken = state.app.user?.refreshToken;

    if (refreshToken) {
      const refreshResult = await rawBaseQuery(
        {
          url: "/auth/refresh",
          method: "POST",
          body: { refreshToken },
        },
        api,
        extraOptions
      );

      if (refreshResult.data) {

        const { accessToken, refreshToken } = (
          refreshResult.data as {
            success: boolean;
            message: string;
            data: { accessToken: string; refreshToken: string };
          }
        ).data;

        api.dispatch(setTokens({ accessToken, refreshToken }));

        // 🔁 retry original request
        result = await rawBaseQuery(args, api, extraOptions);
      } else {
        api.dispatch(logOut());
      }
    } else {
      api.dispatch(logOut());
    }
  }

  return result;
};

// create api
export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  endpoints: () => ({}),
});

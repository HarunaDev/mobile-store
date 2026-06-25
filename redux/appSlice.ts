import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface User {
  userId: string;
  accessToken: string;
  refreshToken: string;
}

interface AppState {
  userInfo: any;
  user: User | null;
  isAuthenticated: boolean;
}

const initialState: AppState = {
  user: null,
  isAuthenticated: false,
  userInfo: undefined,
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    // 🔐 Set full user after login
    setUser(state, action: PayloadAction<User>) {
      state.user = action.payload;
      state.isAuthenticated = true;
      AsyncStorage.setItem("user", JSON.stringify(action.payload));
    },

    // 🔁 Update only tokens
    setTokens(
      state,
      action: PayloadAction<{ accessToken: string; refreshToken?: string }>
    ) {
      if (state.user) {
        state.user.accessToken = action.payload.accessToken;

        if (action.payload.refreshToken) {
          state.user.refreshToken = action.payload.refreshToken;
        }
        AsyncStorage.setItem("user", JSON.stringify(state.user));
      }
    },

    // 🚪 Logout
    logOut(state) {
      state.user = null;
      state.isAuthenticated = false;
      AsyncStorage.removeItem("user");
    },
  },
});

export const {
  setUser,
  setTokens,
  //   updateProfile,
  logOut,
} = appSlice.actions;

export default appSlice.reducer;

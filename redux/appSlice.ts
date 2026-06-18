import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface User {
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
    userInfo: undefined
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    // 🔐 Set full user after login
    setUser(state, action: PayloadAction<User>) {
      state.user = action.payload;
      state.isAuthenticated = true;
    },

    // 🔁 Update only tokens
    setTokens(
      state,
      action: PayloadAction<{ accessToken: string; refreshToken?: string; }>
    ) {
      if (state.user) {
        state.user.accessToken = action.payload.accessToken;

        if (action.payload.refreshToken) {
          state.user.refreshToken = action.payload.refreshToken;
        }
      }
    },

    // 👤 Update profile after onboarding
    // updateProfile(
    //   state,
    //   action: PayloadAction<{
    //     handle: string;
    //     recoveryEmail?: string;
    //   }>
    // ) {
    //   if (state.user) {
    //     state.user = {
    //       ...state.user,
    //       firstName: action.payload.handle,
    //       email: action.payload.recoveryEmail || state.user.email,
    //     };
    //   }
    // },

    // 🚪 Logout
    logOut(state) {
      state.user = null;
      state.isAuthenticated = false;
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
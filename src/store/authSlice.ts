import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { LoginCredentials, User } from "../api/types";
import { login as apiLogin, getMe as apiGetMe } from "../api/dummyJson";

import {
  storeAuthToken,
  removeAuthToken,
  getAuthToken,
  storeUserId,
  removeUserId,
  storeIsSuperadmin,
  getIsSuperadmin,
  removeIsSuperadmin,
} from "../services/mmkvStorage";

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  isSuperadmin: boolean;
}

const initialState: AuthState = {
  user: null,
  token: null,
  isLoading: false,
  error: null,
  isSuperadmin: false,
};

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials: LoginCredentials, { rejectWithValue }) => {
    try {
      const response = await apiLogin(credentials);
      storeAuthToken(response.accessToken);
      storeUserId(response.id);
      const isSuperadminUser = credentials.username === "superadmin";
      console.log("isSuperAdmin", isSuperadminUser);
      storeIsSuperadmin(isSuperadminUser);
      return { user: response, token: response.accessToken, isSuperadmin: isSuperadminUser };
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || "Login failed";
      return rejectWithValue(errorMessage);
    }
  }
);

export const loadUserFromToken = createAsyncThunk("auth/loadUserFromToken", async (_, { rejectWithValue }) => {
  try {
    const token = getAuthToken();
    if (!token) {
      return rejectWithValue("No token found");
    }

    const user = await apiGetMe();

    const isSuperadminUser = getIsSuperadmin();

    return { user, token, isSuperadmin: isSuperadminUser };
  } catch (error: any) {
    removeAuthToken();
    removeUserId();
    removeIsSuperadmin();
    const errorMessage = error.response?.data?.message || error.message || "Session expired or invalid";
    return rejectWithValue(errorMessage);
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isSuperadmin = false;
      state.error = null;
      removeAuthToken();
      removeUserId();
      removeIsSuperadmin();
    },
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isSuperadmin = action.payload.isSuperadmin;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        state.user = null;
        state.token = null;
        state.isSuperadmin = false;
      })
      .addCase(loadUserFromToken.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isSuperadmin = action.payload.isSuperadmin;
      })
      .addCase(loadUserFromToken.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        state.user = null;
        state.token = null;
        state.isSuperadmin = false;
      });
  },
});
export const { logout, clearAuthError } = authSlice.actions;

export default authSlice.reducer;

import { createSlice, createAsyncThunk, configureStore } from "@reduxjs/toolkit";
import axios from "axios";

const API_BASE_URL = window.location.hostname === "localhost" 
  ? "http://localhost:5000/api" 
  : "https://nation-syoungauthors-backend.vercel.app/api";

// --- AUTH THUNKS ---

export const signInUser = createAsyncThunk(
  "auth/signInUser",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/signin`, credentials);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Login failed");
    }
  }
);

export const signUpUser = createAsyncThunk(
  "auth/signUpUser",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/signup`, userData);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Registration failed");
    }
  }
);

// --- AUTH SLICE ---

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    token: null, // If adding JWT later
    isLoggedIn: localStorage.getItem("isLoggedIn") === "true",
    loading: false,
    error: null,
    successMessage: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isLoggedIn = false;
      state.error = null;
      localStorage.removeItem("isLoggedIn");
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Sign In
      .addCase(signInUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signInUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isLoggedIn = true;
        state.user = action.payload.user;
        state.error = null;
        localStorage.setItem("isLoggedIn", "true");
      })
      .addCase(signInUser.rejected, (state, action) => {
        state.loading = false;
        // Use message from payload if it exists, otherwise use payload itself if it's a string, otherwise fallback
        state.error = action.payload?.message || (typeof action.payload === 'string' ? action.payload : action.error.message);
      })
      // Sign Up
      .addCase(signUpUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signUpUser.fulfilled, (state, action) => {
        state.loading = false;
        state.successMessage = action.payload.message;
      })
      .addCase(signUpUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || action.error.message;
      });
  },
});

export const { logout, clearError } = authSlice.actions;

// --- STORE CREATION ---

const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
  },
});

export default store;

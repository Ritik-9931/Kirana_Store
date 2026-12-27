
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { jwtDecode } from "jwt-decode";
import api from "../../service/Api";

const isTokenValid = (token) => {
  if (!token) return false;

  try {
    const decoded = jwtDecode(token);
    return decoded.exp * 1000 > Date.now();
  } catch {
    return false;
  }
};

const savedToken = localStorage.getItem("kirana_token");
const validToken = isTokenValid(savedToken);

if (!validToken) {
  localStorage.removeItem("kirana_token");
  localStorage.removeItem("userId");
}

const initialState = {
  userId: validToken ? localStorage.getItem("userId") : null,
  token: validToken ? savedToken : null,
  isAuthenticated: validToken,
  loading: false,
  error: null,
  success: false,
  message: null,
};

const getErrorMessage = (error) =>
  error.response?.data?.message ||
  error.response?.data?.error ||
  error.message ||
  "Something went wrong";

export const registerUser = createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    try {
      const res = await api.post("/auth/register", userData);
      return res.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const loginUser = createAsyncThunk(
  "auth/login",
  async (userData, { rejectWithValue }) => {
    try {
      const res = await api.post("/auth/login", userData);

      const token = res.data?.data?.token;
      const userId = res.data?.data?.id;

      if (!token) {
        return rejectWithValue("Authentication token not received");
      }

      if (!isTokenValid(token)) {
        return rejectWithValue("Received token is expired or invalid");
      }

      localStorage.setItem("kirana_token", token);

      if (userId) {
        localStorage.setItem("userId", userId);
      } else {
        localStorage.removeItem("userId");
      }

      return {
        token,
        userId: userId || null,
        message: res.data.message,
      };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      await api.post("/auth/logout");
      return true;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

const clearSession = (state) => {
  state.userId = null;
  state.token = null;
  state.isAuthenticated = false;
  state.loading = false;

  localStorage.removeItem("kirana_token");
  localStorage.removeItem("userId");
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    logout: (state) => {
      clearSession(state);
      state.error = null;
      state.success = false;
      state.message = null;
    },

    clearAuthError: (state) => {
      state.error = null;
    },

    clearAuthSuccess: (state) => {
      state.success = false;
      state.message = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.message = action.payload.message;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Registration failed";
      })

      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.userId = action.payload.userId;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.success = true;
        state.message = action.payload.message;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login failed";
        state.isAuthenticated = false;
      })

      .addCase(logoutUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        clearSession(state);
        state.error = null;
        state.success = false;
        state.message = "Logout successful";
      })
      .addCase(logoutUser.rejected, (state, action) => {
        clearSession(state);
        state.error = action.payload;
      });
  },
});

export const {
  logout,
  clearAuthError,
  clearAuthSuccess,
} = authSlice.actions;

export default authSlice.reducer;
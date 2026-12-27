import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../service/Api";

// GET CURRENT USER PROFILE
export const getCurrentUser = createAsyncThunk(
    "user/getCurrentUser",
    async (_, { rejectWithValue }) => {
        try {
            const userId = localStorage.getItem("userId");

            if (!userId) {
                return rejectWithValue("User ID not found");
            }

            const response = await api.get(`/user/${userId}`);

            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to fetch user profile"
            );
        }
    }
);

// INITIAL STATE
const initialState = {
    user: null,
    loading: false,
    error: null,
    success: false,
};

// USER SLICE
const userSlice = createSlice({
    name: "user",
    initialState,

    reducers: {
        clearUserError: (state) => {
            state.error = null;
        },

        clearUser: (state) => {
            state.user = null;
            state.error = null;
            state.success = false;
        },
    },

    extraReducers: (builder) => {
        builder

            // PENDING
            .addCase(getCurrentUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            // FULFILLED
            .addCase(getCurrentUser.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.user = action.payload.data;
            })

            // REJECTED
            .addCase(getCurrentUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });
    },
});

export const { clearUserError, clearUser } = userSlice.actions;

export default userSlice.reducer;
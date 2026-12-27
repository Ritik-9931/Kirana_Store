import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../service/Api";

export const getAllProducts = createAsyncThunk(
    "product/getAllProducts",

    async(_, { rejectWithValue }) => {
        try {
            const res = await api.get("/product/getAll");

            return res.data.data;
        } catch (error) {
            return rejectWithValue(
                error.res?.data?.message ||
                "Failed to fetch data"
            )
        }
    }
);

const productSlice = createSlice({
    name: "product",
    initialState: {
        products: null,
        loading: false,
        error: null,
        success: false,
    },

    reducers: {
        clearProductError: (state) => {
            state.error = null;
        },

        clearProducts: (state) => {
            state.products = null;
            state.loading = false;
            state.success = false;
            state.error = null;
        }
    },

    extraReducers: (builder) => {
        builder
            .addCase(getAllProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getAllProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.success = true;
                state.products = action.payload;
            })
            .addCase(getAllProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            })
    }
});

export const { clearProductError, clearProducts } = productSlice.actions;

export default productSlice.reducer;
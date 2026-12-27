import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../service/Api";

export const getCart = createAsyncThunk(
  "cart/getCart",

  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/cart");

      return res.data;
    } catch (error) {
      rejectWithValue(error.response?.data?.message || "Item don't retrieved!");
    }
  },
);

export const addToCart = createAsyncThunk(
  "cart/addToCart",

  async ({ productId, quantity }, { rejectWithValue }) => {
    try {
      const res = await api.post("/cart/add", {
        productId,
        quantity,
      });

      return res.data;
    } catch (error) {
      rejectWithValue(error.response?.data?.message || "Failed to add cart");
    }
  },
);

export const removeFromCart = createAsyncThunk(
  "cart/removeFromCart",

  async (productId, { rejectWithValue }) => {
    try {
      const res = await api.delete(`/cart/remove/${productId}`);

      return res.data;
    } catch (error) {
      rejectWithValue(
        error.response?.data?.message || "Failed to remove item from cart",
      );
    }
  },
);

export const updateCartItem = createAsyncThunk(
    "cart/updateCartItem",

    async({ productId, quantity }, { rejectWithValue }) => {
        try {
            const res = await api.put("/cart/update", {
                productId,
                quantity,
            });

            return res.data;
        } catch (error) {
            rejectWithValue(
                error.response?.data?.message || "Failed to update item in Cart"
            );
        }
    }
)

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cart: [],
    loading: false,
    error: null,
    success: false,
  },

  reducers: {
    resetCartStatus: (state) => {
      state.error = null;
      state.success = false;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload.data || [];
        state.success = true;
        state.error = null;
      })
      .addCase(getCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
        state.success = false;
      })

      .addCase(addToCart.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.error = null;

        // state.cart = action.payload;
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
        state.success = false;
      })

      .addCase(removeFromCart.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.error = null;
      })
      .addCase(removeFromCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
        state.success = false;
      })

      .addCase(updateCartItem.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.error = null;
      })
      .addCase(updateCartItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
        state.success = false;
      })
  },
});

export const { resetCartStatus } = cartSlice.actions;

export default cartSlice.reducer;

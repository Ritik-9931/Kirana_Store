import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slice/AuthSlice";
import userReducer from "./slice/UserSlice";
import productReducer from "./slice/ProductSlice";
import cartReducer from './slice/CartSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    product: productReducer,
    cart: cartReducer,
  },
});

export default store;
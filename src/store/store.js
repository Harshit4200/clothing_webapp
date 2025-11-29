import { configureStore } from '@reduxjs/toolkit';
// Import the reducer logic from our slices
import cartReducer from './features/cartSlice';
import authReducer from './features/authSlice';
import wishlistReducer from './features/wishlistSlice'; // <-- 1. Import the new reducer

export const store = configureStore({
  reducer: {
    // This is how we "register" our slices with the main store.
    cart: cartReducer,
    auth: authReducer,
    wishlist: wishlistReducer, // <-- 2. Add the new reducer
  },
});

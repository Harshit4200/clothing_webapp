import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [], // An array of product objects
};

export const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    // We'll use one "toggle" action
    toggleWishlistItem: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find((item) => item.id === product.id);

      if (existingItem) {
        // If it's already in the wishlist, remove it
        state.items = state.items.filter((item) => item.id !== product.id);
      } else {
        // If it's not in the wishlist, add it
        state.items.push(product);
      }
    },
  },
});

export const { toggleWishlistItem } = wishlistSlice.actions;

// We'll also create a "selector" to easily check if an item is in the wishlist
// This will be useful for our heart icon button
export const selectIsItemInWishlist = (state, id) => 
  state.wishlist.items.some((item) => item.id === id);

export default wishlistSlice.reducer;
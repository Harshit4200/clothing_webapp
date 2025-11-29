import { createSlice } from '@reduxjs/toolkit';

// This is the initial "empty" state of our cart.
const initialState = {
  items: [], // This will be an array of product objects
};

export const cartSlice = createSlice({
  name: 'cart', // The name of this "slice"
  initialState,
  // "Reducers" are functions that define how our state can be updated.
  reducers: {
    // Action: Add an item to the cart
    addItem: (state, action) => {
      // 'action.payload' is the product object we want to add
      const productToAdd = action.payload;

      // Check if the item is already in the cart
      const existingItem = state.items.find((item) => item.id === productToAdd.id);

      if (existingItem) {
        // If it exists, just increase its quantity
        existingItem.quantity += 1;
      } else {
        // If it's a new item, add it to the array with a quantity of 1
        state.items.push({ ...productToAdd, quantity: 1 });
      }
    },

    // Action: Remove an item from the cart
    removeItem: (state, action) => {
      // 'action.payload' will just be the ID of the item to remove
      const itemIdToRemove = action.payload;
      state.items = state.items.filter((item) => item.id !== itemIdToRemove);
    },

    // Action: Update the quantity of an item
    updateQuantity: (state, action) => {
      // 'action.payload' will be an object like { id: 123, quantity: 3 }
      const { id, quantity } = action.payload;
      const itemToUpdate = state.items.find((item) => item.id === id);

      if (itemToUpdate) {
        if (quantity > 0) {
          itemToUpdate.quantity = quantity;
        } else {
          // If quantity is 0 or less, remove the item
          state.items = state.items.filter((item) => item.id !== id);
        }
      }
    },

    // Action: Clear the entire cart
    clearCart: (state) => {
      state.items = [];
    },
  },
});

// "Export" our actions so other components (like our 'Add to Cart' button) can use them
export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions;

// Export the reducer itself, which our main "store" will use
export default cartSlice.reducer;

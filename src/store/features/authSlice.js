import { createSlice } from '@reduxjs/toolkit';

// 1. Update initialState to also track the token
const initialState = {
  isAuthenticated: false,
  user: null,
  token: null, // We should also store the token here
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Action to log the user in
    login: (state, action) => {
      // 2. --- THIS IS THE FIX ---
      // The action.payload is the object: { user: {...}, token: "..." }
      // We need to destructure it.
      state.isAuthenticated = true;
      state.user = action.payload.user; // <-- Pull the user object out
      state.token = action.payload.token; // <-- Pull the token out

      // (We don't need localStorage logic here since our app
      // is now fully driven by Redux state)
    },
    // Action to log the user out
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.token = null; // <-- Also clear the token
    },
  },
});

// Export the actions
export const { login, logout } = authSlice.actions;

// Export the reducer
export default authSlice.reducer;
// "use client"
import { configureStore } from '@reduxjs/toolkit';
import userReducer from './user/user.slice';

// Safe check for localStorage
const isBrowser = typeof window !== "undefined";
const savedToken = isBrowser ? localStorage.getItem('token') : null;

// Define preloaded state
const preloadedUserState = {
  userInfo: savedToken ? { token: savedToken } : null,
  isLoading: false,
  isError: false,
  errorMessage: '',
};

export const store = configureStore({
  reducer: {
    user: userReducer,
  },
  preloadedState: {
    user: preloadedUserState,
  },
});

// Define types for RootState and AppDispatch
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;

// "use client"
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./user/user.slice";
import programReducer from "./program/program.slice";
import clientReducer from "./client/client.slice";
import passwordReducer from "./forgot/forgot.slice"; // Імпортуйте passwordReducer

const isBrowser = typeof window !== "undefined";
const savedToken = isBrowser ? localStorage.getItem("token") : null;

const preloadedUserState = {
  userInfo: savedToken
    ? {
        token: savedToken,
        id: "id",
        name: "name",
        email: "email",
        accessToken: "your_access_token",
      }
    : null,
  isRegistrationComplete: false,
  isLoading: false,
  isError: false,
  errorMessage: "",
};

export const store = configureStore({
  reducer: {
    user: userReducer,
    program: programReducer,
    client: clientReducer,
    password: passwordReducer, 
  },
  preloadedState: {
    user: preloadedUserState,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;

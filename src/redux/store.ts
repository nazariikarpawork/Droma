import { configureStore } from "@reduxjs/toolkit";
import userReducer, { refreshToken } from "./user/user.slice";
import programReducer from "./program/program.slice";
import clientReducer from "./client/client.slice";
import passwordReducer from "./forgot/forgot.slice";
import audioReducer from "./audio/audio.slice";
import audioCollectionReducer from "./audioCollection/audioCollection.slice";
import coachReducer, { fetchCoachData } from "./coach/coach.slice";
import clientInfoReducer from "./clientInfo/clientInfo.slice";

const isBrowser = typeof window !== "undefined";
const savedToken = isBrowser ? localStorage.getItem("token") : null;

const preloadedUserState = {
  userInfo: savedToken
    ? {
        token: savedToken,
        id: "",
        name: "",
        email: "",
        refreshToken: "",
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
    audioTracks: audioReducer,
    audioCollections: audioCollectionReducer,
    coach: coachReducer,
    clientInfo: clientInfoReducer,
  },
  preloadedState: {
    user: preloadedUserState,
  },
});

store.dispatch(fetchCoachData());

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
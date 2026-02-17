import { configureStore, getDefaultMiddleware } from '@reduxjs/toolkit';
import userReducer, { fetchUserInfo, refreshToken } from './user/user.slice';
import programReducer from './program/program.slice';
import clientReducer, { fetchNewClientsThisWeek } from './client/client.slice';
import passwordReducer from './forgot/forgot.slice';
import audioReducer from './audio/audio.slice'; 
import Cookie from 'js-cookie';

const isBrowser = typeof window !== 'undefined';
// const savedToken = isBrowser ? localStorage.getItem('token') : null;
const savedToken = isBrowser ? Cookie.get('token') : null;

const preloadedUserState = {
  userInfo: savedToken
    ? {
        token: savedToken,
        id: '',
        name: '',
        email: '',
        accessToken: '',
        refreshToken: '',
      }
    : null,
  isRegistrationComplete: false,
  isLoading: false,
  isError: false,
  errorMessage: '',
};

export const store = configureStore({
  reducer: {
    user: userReducer,
    program: programReducer,
    client: clientReducer,
    password: passwordReducer,
    audioTracks: audioReducer,
  },
  preloadedState: {
    user: preloadedUserState,
  },
  middleware: (getDefaultMiddleware) =>
  getDefaultMiddleware().concat([
    /* Middleware to handle authorization errors */
    ({ dispatch, getState }) => next => action => {
      const result = next(action);
      if (action.type === 'user/fetchUserInfo/rejected') {
        const error = action.error?.message || '';
        if (error.includes('authorization')) { // Check the error message for an authorization issue
          dispatch(refreshToken()).then(() => {
            // Reattempt the fetchUserInfo action
            dispatch(fetchUserInfo());

            // Optionally, refresh the page if needed
            // window.location.reload();
          });
        }
      }
      return result;
    }
  ]),
});

// Dispatch fetchUserInfo on store initialization
store.dispatch(fetchUserInfo());

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;

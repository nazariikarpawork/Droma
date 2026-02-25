import { configureStore, getDefaultMiddleware } from '@reduxjs/toolkit';
import userReducer, { refreshToken } from './user/user.slice';
import programReducer from './program/program.slice';
import clientReducer, { fetchNewClientsThisWeek } from './client/client.slice';
import passwordReducer from './forgot/forgot.slice';
import audioReducer from './audio/audio.slice';
import coachReducer, { fetchCoachData } from './coach/coach.slice'; // Додано імпорт для coachSlice
import clientInfoReducer from './clientInfo/clientInfo.slice';

const isBrowser = typeof window !== 'undefined';
const savedToken = isBrowser ? localStorage.getItem('token') : null;

const preloadedUserState = {
  userInfo: savedToken
    ? {
        token: savedToken,
        id: '',
        name: '',
        email: '',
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
    coach: coachReducer, 
    clientInfo: clientInfoReducer,
  },
  preloadedState: {
    user: preloadedUserState,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([
      /* Middleware to handle authorization errors */
      ({ dispatch, getState }) => (next) => (action) => {
        const result = next(action);
        if (action.type === 'user/fetchUserInfo/rejected') {
          const error = action.error?.message || '';
          if (error.includes('authorization')) {
            dispatch(refreshToken()).then(() => {
              dispatch(fetchUserInfo());
            });
          }
        }
        return result;
      },
    ]),
});

// Dispatch fetchUserInfo and fetchCoachData on store initialization
// store.dispatch(fetchUserInfo());
store.dispatch(fetchCoachData());

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;

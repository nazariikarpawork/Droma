import { configureStore } from '@reduxjs/toolkit';
import userReducer, { refreshToken } from './user/user.slice';
import programReducer from './program/program.slice';
import clientReducer from './client/client.slice';
import passwordReducer from './forgot/forgot.slice';
import audioReducer from './audio/audio.slice';
import coachReducer, { fetchCoachData } from './coach/coach.slice';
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
      ({ dispatch }) => (next) => (action) => {
        const result = next(action);
        if (action.type.endsWith('rejected') && action.error?.message === 'Unauthorized') {
          dispatch(refreshToken()).then(() => {
            if (action.meta?.retry) {
              dispatch(action.meta.retry);
            }
          });
        }
        return result;
      },
    ]),
});

// Dispatch actions to fetch initial data
// store.dispatch(fetchUserInfo());
store.dispatch(fetchCoachData());

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;

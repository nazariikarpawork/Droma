import { API_URL } from "@/redux/api";
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store";

/**
 * Paces are a Mixed field in Mongo. The app writes { pace, units }; the
 * backend's own User type still describes { value, type }.
 */
export interface Pace {
  pace?: string;
  units?: string;
  value?: string;
  type?: string;
}

export interface ClientUserProfile {
  fullname: string;
  dateOfBirth?: string;
  averagePace?: Pace;
  goalPace?: Pace;
  trainingPreferences?: string;
  workouts: string[];
}

/** A runner's User document as the backend serializes it (password stripped). */
export interface ClientUser {
  _id: string;
  email: string;
  provider: string;
  role: string;
  status: boolean;
  code?: string;
  trainerId?: string;
  programId?: string;
  profile: ClientUserProfile;
  createdAt?: string;
  updatedAt?: string;
}

/** One entry of /getAllTrainerUsers. */
export interface Client {
  user: ClientUser;
  /** "years,months" since the first workout; null before there is one. */
  yearsOfTraining: string | null;
  /** Preformatted: "34 y.o." (or "null y.o." without a birth date). */
  age: string;
  avatar: string | null;
}

export interface TrainerClientsResponse {
  userCount: number;
  clients: Client[];
}

/** One entry of /users/top. */
export interface TopClient {
  _id: string;
  email: string;
  profile: ClientUserProfile;
  workoutCount: number;
  avatarUrl: string | null;
  yearsOfTraining: string | null;
  age: string;
}

export interface TopClientsResponse {
  topUsers: TopClient[];
}

export interface ClientProgram {
  _id: string;
  title: string;
  goal: string;
  description: string;
  code: string;
  trainerId: string;
  imageUrl: string;
}

/** One entry of /getNewClientsThisWeek: the user with its program populated. */
export interface NewClient extends Omit<ClientUser, "programId"> {
  programId?: ClientProgram | null;
  /** Absent when the runner has no avatar. */
  avatarUrl?: string;
  age: string;
}

export interface NewClientsThisWeekResponse {
  users: NewClient[];
}

export interface ThisWeekStatResponse {
  usersCount: number;
  workoutsCount: number;
}

/**
 * Each list holds [] until its request lands, then the endpoint's whole
 * response body — the pages tell the two apart.
 */
export interface ClientState {
  clients: TrainerClientsResponse | [];
  topClients: TopClientsResponse | [];
  newClientsThisWeek: NewClientsThisWeekResponse | [];
  thisWeekStat: ThisWeekStatResponse | [];
  isLoading: boolean;
  isError: boolean;
  errorMessage: string;
}

/** The lists a client thunk fills in. */
type ClientListKey = "clients" | "topClients" | "newClientsThisWeek" | "thisWeekStat";

const initialState: ClientState = {
  clients: [],
  topClients: [],
  newClientsThisWeek: [],
  thisWeekStat: [],
  isLoading: false,
  isError: false,
  errorMessage: "",
};

const fetchData = async <T>(url: string, token: string | undefined): Promise<T> => {
  if (!token) throw new Error("User not authenticated");

  const response = await fetch(url, {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!response.ok) throw new Error("Network response was not ok");

  const data: T = await response.json();

  return data;
};

const createClientThunk = <Returned>(type: string, url: string) =>
  createAsyncThunk<Returned, void, { state: RootState; rejectValue: string }>(
    `client/${type}`,
    async (_, { getState, rejectWithValue }) => {
      try {
        // fetchData rejects a missing token as "User not authenticated".
        const token = (getState() as RootState).user.userInfo?.token;
        return await fetchData<Returned>(url, token);
      } catch (error) {
        console.error(`Error fetching ${type}:`, error);
        return rejectWithValue(
          error instanceof Error ? error.message : "Unknown error"
        );
      }
    }
  );

export const fetchAllClients = createClientThunk<TrainerClientsResponse>(
  "fetchAllClients",
  `${API_URL}/getAllTrainerUsers`
);

export const fetchThisWeek = createClientThunk<ThisWeekStatResponse>(
  "thisWeek",
  `${API_URL}/getNewClientsThisWeekStats`
);

export const fetchTopClients = createClientThunk<TopClientsResponse>(
  "fetchTopClients",
  `${API_URL}/users/top`
);

export const fetchNewClientsThisWeek = createClientThunk<NewClientsThisWeekResponse>(
  "fetchNewClientsThisWeek",
  `${API_URL}/getNewClientsThisWeek`
);

const clientSlice = createSlice({
  name: "client",
  initialState,
  reducers: {
    clearClients: (state) => {
      state.clients = [];
      state.topClients = [];
      state.newClientsThisWeek = [];
      state.thisWeekStat = [];
      state.isLoading = false;
      state.isError = false;
      state.errorMessage = "";
    },
  },
  extraReducers: (builder) => {
    const handlePending = (state: ClientState) => {
      state.isLoading = true;
      state.isError = false;
      state.errorMessage = "";
    };

    const handleFulfilled = <K extends ClientListKey>(key: K) => {
      return (state: ClientState, action: PayloadAction<ClientState[K]>) => {
        state.isLoading = false;
        state[key] = action.payload;
      };
    };

    const handleRejected = (
      state: ClientState,
      action: PayloadAction<string | undefined>
    ) => {
      state.isLoading = false;
      state.isError = true;
      state.errorMessage = action.payload ?? "An unknown error occurred";
    };
    builder
    .addCase(fetchAllClients.pending, handlePending)
    .addCase(fetchAllClients.fulfilled, handleFulfilled('clients'))
    .addCase(fetchAllClients.rejected, handleRejected)
    .addCase(fetchThisWeek.pending, handlePending)
    .addCase(fetchThisWeek.fulfilled, handleFulfilled('thisWeekStat'))
    .addCase(fetchThisWeek.rejected, handleRejected)
    .addCase(fetchTopClients.pending, handlePending)
    .addCase(fetchTopClients.fulfilled, handleFulfilled('topClients'))
    .addCase(fetchTopClients.rejected, handleRejected)
    .addCase(fetchNewClientsThisWeek.pending, handlePending)
    .addCase(fetchNewClientsThisWeek.fulfilled, handleFulfilled('newClientsThisWeek'))
    .addCase(fetchNewClientsThisWeek.rejected, handleRejected)
},
});

export const { clearClients } = clientSlice.actions;

export default clientSlice.reducer;

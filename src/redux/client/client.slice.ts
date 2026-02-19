import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store";
interface Client {
  id: string;
  name: string;
  age: number;
}

interface ProgramState {
  clients: Client[];
  topClients: Client[];
  newClientsThisWeek: Client[];
  thisWeekStat: any;
  isLoading: boolean;
  isError: boolean;
  errorMessage: string;
}

const initialState: ProgramState = {
  clients: [],
  topClients: [],
  newClientsThisWeek: [],
  thisWeekStat: [],
  isLoading: false,
  isError: false,
  errorMessage: "",
};

const fetchData = async (url: string, token: string | undefined) => {
  if (!token) throw new Error("User not authenticated");

  const response = await fetch(url, {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
  });

  // Виведення статусу відповіді та іншої інформації
  // console.log("Response Status:", response.status);
  // console.log("Response OK:", response.ok);

  if (!response.ok) throw new Error("Network response was not ok");

  const data = await response.json();

  return data;
};

const createClientThunk = (type: string, url: string) =>
  createAsyncThunk<Client[], void, { state: RootState; rejectValue: string }>(
    `client/${type}`,
    async (_, { getState, rejectWithValue }) => {
      try {
        const token = (getState() as RootState).user.userInfo.token;
        return await fetchData(url, token);
      } catch (error) {
        console.error(`Error fetching ${type}:`, error);
        return rejectWithValue(
          error instanceof Error ? error.message : "Unknown error"
        );
      }
    }
  );

export const fetchAllClients = createClientThunk(
  "fetchAllClients",
  "https://backend-wn2t.onrender.com/api/getAllTrainerUsers"
);

export const fetchThisWeek = createClientThunk(
  "thisWeek",
  "https://backend-wn2t.onrender.com/api/getNewClientsThisWeekStats"
);

export const fetchTopClients = createClientThunk(
  "fetchTopClients",
  "https://backend-wn2t.onrender.com/api/users/top"
);

export const fetchNewClientsThisWeek = createClientThunk(
  "fetchNewClientsThisWeek",
  "https://backend-wn2t.onrender.com/api/getNewClientsThisWeek"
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
    const handlePending = (state: ProgramState) => {
      state.isLoading = true;
      state.isError = false;
      state.errorMessage = "";
    };

    const handleFulfilled = (actionType: string) => {
      return (state: ProgramState, action: PayloadAction<Client[]>) => {
        state.isLoading = false;
        state[actionType] = action.payload;
      };
    };

    const handleRejected = (
      state: ProgramState,
      action: PayloadAction<string | undefined>
    ) => {
      state.isLoading = false;
      state.isError = true;
      state.errorMessage = action.payload ?? "An unknown error occurred";
    };

    builder
      .addCase(fetchAllClients.pending, handlePending)
      .addCase(fetchAllClients.fulfilled, handleFulfilled("clients"))
      .addCase(fetchAllClients.rejected, handleRejected)
      .addCase(fetchThisWeek.pending, handlePending)
      .addCase(fetchThisWeek.fulfilled, handleFulfilled("thisWeekStat"))
      .addCase(fetchThisWeek.rejected, handleRejected)

      .addCase(fetchTopClients.pending, handlePending)
      .addCase(fetchTopClients.fulfilled, handleFulfilled("topClients"))
      .addCase(fetchTopClients.rejected, handleRejected)

      .addCase(fetchNewClientsThisWeek.pending, handlePending)
      .addCase(
        fetchNewClientsThisWeek.fulfilled,
        handleFulfilled("newClientsThisWeek")
      )
      .addCase(fetchNewClientsThisWeek.rejected, handleRejected);
  },
});

export const { clearClients } = clientSlice.actions;

export default clientSlice.reducer;

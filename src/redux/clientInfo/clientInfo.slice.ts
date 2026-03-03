import { createSlice, createAsyncThunk, createAction } from "@reduxjs/toolkit";

const getToken = () => localStorage.getItem("token");

export const fetchClientInfo = createAsyncThunk(
  "clientInfo/fetchClientInfo",
  async (userId: string, { getState, dispatch, rejectWithValue }) => {
    try {
      const token = getToken();
      const headers: any = {
        "Content-Type": "application/json",
      };

      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const response = await fetch(
        `https://backend-wn2t.onrender.com/api/getTrainersUser/${userId}`,
        {
          method: "GET",
          headers: headers,
        }
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

export const getAllProgramWeeks = createAsyncThunk(
  "clientInfo/getAllProgramWeeks",
  async (userId, { getState, dispatch, rejectWithValue }) => {
    try {
      const token = getToken();
      const headers = {
        "Content-Type": "application/json",
      };

      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      // Append the userId to the URL
      const response = await fetch(
        `https://backend-wn2t.onrender.com/api/getAllProgramWeeks/${userId}`,
        {
          method: "GET",
          headers: headers,
        }
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

export const fetchWeekOpen = createAsyncThunk(
  "clientInfo/fetchWeekOpen",
  async ({ userId, week }, { getState, dispatch, rejectWithValue }) => {
    try {
      const token = getToken();
      const headers = {
        "Content-Type": "application/json",
      };

      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const response = await fetch(
        `https://backend-wn2t.onrender.com/api/getWeekOpen/${userId}&${week}`,
        {
          method: "GET",
          headers: headers,
        }
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);




export const clearClientData = createAction("clientInfo/clearClientData");


const clientInfoSlice = createSlice({
  name: "clientInfo",
  initialState: {
    clientData: null,
    programWeeks: null,
    isLoading: false,
    isError: false,
    errorMessage: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchClientInfo.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(fetchClientInfo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.clientData = action.payload;
      })
      .addCase(fetchClientInfo.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.error.message || "Failed to fetch client info.";
      })
      .addCase(clearClientData, (state) => {
        state.clientData = null;
      })
      // Handling getAllProgramWeeks
      .addCase(getAllProgramWeeks.pending, (state) => {
        state.isLoading = true; // Consider using a separate loading state for this if needed
      })
      .addCase(getAllProgramWeeks.fulfilled, (state, action) => {
        state.isLoading = false;
        state.programWeeks = action.payload; // Make sure to add `programWeeks` to your initial state
      })
      .addCase(getAllProgramWeeks.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.error.message || "Failed to fetch program weeks.";
      })
      .addCase(fetchWeekOpen.pending, (state) => {
        // Handle pending state if needed
      })
      .addCase(fetchWeekOpen.fulfilled, (state, action) => {
        // Handle successful fetch, e.g., update state with the fetched data
      })
      .addCase(fetchWeekOpen.rejected, (state, action) => {
        // Handle failed fetch
        state.isError = true;
        state.errorMessage = action.error.message || "Failed to fetch week open data.";
      });
  },

});

export default clientInfoSlice.reducer;

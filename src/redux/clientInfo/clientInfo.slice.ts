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

export const clearClientData = createAction("clientInfo/clearClientData");


const clientInfoSlice = createSlice({
  name: "clientInfo",
  initialState: {
    clientData: null,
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
        // console.log("action.payload", action.payload);
      })
      .addCase(fetchClientInfo.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage =
          action.error.message || "Failed to fetch client info.";
      })
      .addCase(clearClientData, (state) => {
        state.clientData = null;
      });
  },
});

export default clientInfoSlice.reducer;

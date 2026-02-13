import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store";

interface AudioTrack {
  audioFile: string;
  createdAt: string;
}

interface AudioState {
  tracks: AudioTrack[];
  isLoading: boolean;
  isError: boolean;
  errorMessage: string;
}

const initialState: AudioState = {
  tracks: [],
  isLoading: false,
  isError: false,
  errorMessage: "",
};

export const fetchAllAudioTracks = createAsyncThunk(
  "audioTracks/fetchAllAudioTracks",
  async (_, { getState, rejectWithValue }) => {
    const token = (getState() as RootState).user.userInfo?.token;

    if (!token) {
      return rejectWithValue("Токен не знайдено");
    }

    try {
      const response = await fetch(
        "https://droma-app-backend.onrender.com/api/getTrainersAudioTracks",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      return await response.json();
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

const audioSlice = createSlice({
  name: "audioTracks",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllAudioTracks.pending, (state) => {
        console.log("Запит на аудіозаписи розпочато");
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })
      .addCase(fetchAllAudioTracks.fulfilled, (state, action) => {
        console.log("Запит на аудіозаписи успішно виконано:", action.payload);
        state.isLoading = false;
        state.tracks = action.payload;
      })
      .addCase(fetchAllAudioTracks.rejected, (state, action) => {
        console.log("Запит на аудіозаписи відхилено:", action.payload);
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload as string;
      });
  },
});

export default audioSlice.reducer;

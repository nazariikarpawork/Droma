import { API_URL } from "@/redux/api";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { RootState } from "../store";

type Relation = { title: string; _id: string } | null | undefined;

/** One track as /getTrainersAudioTracks returns it. */
export interface AudioTrack {
  _id: string;
  audioFile: string;
  createdAt: string;
  trackName: string;
  duration: string;
  // Optional since the backend stopped requiring them — a track may be keyed by
  // incline/cadence alone.
  pace_id?: Relation;
  intensity_id?: Relation;
  distance_id?: Relation;
  incline?: string;
  cadence?: string;
  part_number?: number;
  updatedAt: string;
  userId: string;
}

/** /getTrainersAudioTracks's response; empty until the first fetch lands. */
interface AudioTracksResponse {
  audios?: AudioTrack[];
  audioCount?: number;
}

interface AudioState {
  tracks: AudioTracksResponse;
  isLoading: boolean;
  isError: boolean;
  errorMessage: string;
  paceId: any;
  intensityId: any;
  distanceId: any;
}

const initialState: AudioState = {
  tracks: {},
  isLoading: false,
  isError: false,
  errorMessage: "",
  paceId: null,
  intensityId: null,
  distanceId: null,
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
        `${API_URL}/getTrainersAudioTracks`,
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

export const createAudioTrack = createAsyncThunk(
  "audioTracks/createAudioTrack",
  // Annotated so the thunk's argument type is inferred as the payload rather than void,
  // which a typed dispatch rejects at the call site.
  async (audioData: any, { getState, rejectWithValue }) => {
    const token = (getState() as RootState).user.userInfo?.token;

    if (!token) {
      return rejectWithValue("Токен не знайдено");
    }
    try {
      const formData = new FormData();
      formData.append("audio", audioData.audioFile);
      formData.append("pace_id", audioData.pace_id);
      formData.append("intensity_id", audioData.intensity_id);
      formData.append("distance_id", audioData.distance_id);
      formData.append("duration", audioData.duration);
      if (audioData.incline) formData.append("incline", audioData.incline);
      if (audioData.cadence) formData.append("cadence", audioData.cadence);
      if (audioData.part_number) formData.append("part_number", audioData.part_number);
      const response = await fetch(
        `${API_URL}/createAudioTrack`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const newTrack = await response.json();

      // The list is refreshed by the component after this thunk resolves
      // (TracksModal/TracksList both dispatch fetchAllAudioTracks). Calling it here
      // referenced a broken module-level stub that threw and made every successful
      // create surface as a rejected action.
      return newTrack;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

export const deleteAudioTrack = createAsyncThunk(
  "audioTracks/deleteAudioTrack",
  async (trackId: string, { getState, rejectWithValue }) => {
    const token = (getState() as RootState).user.userInfo?.token;

    if (!token) {
      return rejectWithValue("Токен не знайдено");
    }

    try {
      const response = await fetch(
        `${API_URL}/deleteAudioTrack/${trackId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      return trackId;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

export const fetchPaceId = createAsyncThunk(
  "audioTracks/fetchPaceId",
  async (_, { getState, rejectWithValue }) => {
    const token = (getState() as RootState).user.userInfo?.token;
    if (!token) {
      return rejectWithValue("Токен не знайдено");
    }

    try {
      const response = await fetch(
        `${API_URL}/getPace`,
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

      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

export const fetchIntensityId = createAsyncThunk(
  "audioTracks/fetchIntensityId",
  async (_, { getState, rejectWithValue }) => {
    const token = (getState() as RootState).user.userInfo?.token;
    if (!token) {
      return rejectWithValue("Токен не знайдено");
    }

    try {
      const response = await fetch(
        `${API_URL}/getAudioIntensity`,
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

      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

export const fetchDistanceId = createAsyncThunk(
  "audioTracks/fetchDistanceId",
  async (_, { getState, rejectWithValue }) => {
    const token = (getState() as RootState).user.userInfo?.token;
    if (!token) {
      return rejectWithValue("Токен не знайдено");
    }

    try {
      const response = await fetch(
        `${API_URL}/getDistance`,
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

      const data = await response.json(); 
      return data; 
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

export const updateAudioTrack = createAsyncThunk(
  "audio/updateAudioTrack",
  async (updateData: any, { getState, rejectWithValue }) => {
    const { id, pace_id, intensity_id, distance_id, incline, cadence, part_number } =
      updateData;
    const token = (getState() as RootState).user.userInfo?.token;

    if (!token) {
      return rejectWithValue("Token not found");
    }

    try {
      const response = await fetch(
        `${API_URL}/updateAudioTrack/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            pace_id,
            intensity_id,
            distance_id,
            incline,
            cadence,
            part_number,
          }),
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
      .addCase(createAudioTrack.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })
      .addCase(createAudioTrack.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
      })      
      .addCase(createAudioTrack.rejected, (state, action) => {

        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload as string;

      })
      .addCase(fetchAllAudioTracks.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })
      .addCase(fetchAllAudioTracks.fulfilled, (state, action) => {
        state.isLoading = false;
        state.tracks = action.payload;
      })
      .addCase(fetchAllAudioTracks.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload as string;
      })

      .addCase(deleteAudioTrack.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })
      .addCase(deleteAudioTrack.fulfilled, (state, action) => {
        state.isLoading = false;
      })
      .addCase(deleteAudioTrack.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload as string;
      })
      .addCase(fetchPaceId.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchPaceId.fulfilled, (state, action) => {
        state.isLoading = false;
        state.paceId = action.payload;
      })
      .addCase(fetchPaceId.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.error.message ?? "";
      })
      .addCase(fetchIntensityId.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchIntensityId.fulfilled, (state, action) => {
        state.isLoading = false;
        state.intensityId = action.payload;
      })
      .addCase(fetchIntensityId.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.error.message ?? "";
      })
      .addCase(fetchDistanceId.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchDistanceId.fulfilled, (state, action) => {
        state.isLoading = false;
        state.distanceId = action.payload;
      })
      .addCase(fetchDistanceId.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.error.message ?? "";
      })
      .addCase(updateAudioTrack.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })
      .addCase(updateAudioTrack.fulfilled, (state, action) => {
        state.isLoading = false;
      })
      .addCase(updateAudioTrack.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.error.message
          ? action.error.message
          : "Error";
      });
  },
});

export default audioSlice.reducer;

import {
  createSlice,
  createAsyncThunk,
  PayloadAction,
  AnyAction,
  AsyncThunkAction,
  Dispatch,
} from "@reduxjs/toolkit";
import { RootState } from "../store";

interface AudioTrack {
  audioFile: string;
  createdAt: string;
  id: any;
}

interface AudioState {
  tracks: AudioTrack[];
  isLoading: boolean;
  isError: boolean;
  errorMessage: string;
  paceId: null;
  intensityId: null;
  distanceId: null;
}

const initialState: AudioState = {
  tracks: [],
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
        "https://backend-wn2t.onrender.com/api/getTrainersAudioTracks",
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
  async (audioData, { getState, rejectWithValue }) => {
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
      // console.log(formData, "formData");
      const response = await fetch(
        "https://backend-wn2t.onrender.com/api/createAudioTrack",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );
      // console.log(formData, "formData");
      if (!response.ok) {
        // console.log(formData, "formData");
        throw new Error("Network response was not ok");
      }

      const newTrack = await response.json();

      dispatch(fetchAllAudioTracks());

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
  async (trackId, { getState, rejectWithValue }) => {
    const token = (getState() as RootState).user.userInfo?.token;

    if (!token) {
      return rejectWithValue("Токен не знайдено");
    }

    try {
      const response = await fetch(
        `https://backend-wn2t.onrender.com/api/deleteAudioTrack/${trackId}`,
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
        "https://backend-wn2t.onrender.com/api/getPace",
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
      // console.log(data, "Pace Data"); // Логування отриманих даних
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
        "https://backend-wn2t.onrender.com/api/getAudioIntensity",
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
      // console.log(data, "Intensity Data"); // Логування отриманих даних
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
        "https://backend-wn2t.onrender.com/api/getDistance",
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

      const data = await response.json(); // Очікування даних від response.json()
      // console.log(data, "Distance Data"); // Логування отриманих даних
      return data; // Повернення даних
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

export const updateAudioTrack = createAsyncThunk(
  "audio/updateAudioTrack",
  async (updateData, { getState, rejectWithValue }) => {
    const { id, pace_id, intensity_id, distance_id } = updateData;
    const token = getState().user.userInfo?.token;

    if (!token) {
      return rejectWithValue("Token not found");
    }

    try {
      const response = await fetch(
        `https://backend-wn2t.onrender.com/api/updateAudioTrack/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ pace_id, intensity_id, distance_id }),
        }
      );

      if (!response.ok) {
        // console.log(updateData, "daa");
        throw new Error("Network response was not ok");
      }

      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message || "Unknown error");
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
        // console.log('Данні до пушу', state.tracks)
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
        // Remove the deleted track from the state
        state.tracks = state.tracks.filter(
          (track) => track.id !== action.payload
        );
      })
      .addCase(deleteAudioTrack.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload as string;
      })

      // PaceId, IntensityId, DistanceId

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
        state.errorMessage = action.error.message;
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
        state.errorMessage = action.error.message;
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
        state.errorMessage = action.error.message;
      })

      // PaceId, IntensityId, DistanceId

      .addCase(updateAudioTrack.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })
      .addCase(updateAudioTrack.fulfilled, (state, action) => {
        state.isLoading = false;
        // Оновлення списку аудіодоріжок, якщо це необхідно
        // Наприклад, знайдіть і оновіть відповідну доріжку в масиві state.tracks
        // const index = state.tracks.findIndex(
        //   (track) => track.id === action.payload.id
        // );
        // if (index !== -1) {
        //   state.tracks[index] = action.payload;
        // }
      })
      .addCase(updateAudioTrack.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.error.message
          ? action.error.message
          : "Сталася помилка при оновленні аудіодоріжки";
      });
  },
});

export default audioSlice.reducer;
function dispatch(
  arg0: AsyncThunkAction<
    any,
    void,
    {
      state?: unknown;
      dispatch?: Dispatch<AnyAction> | undefined;
      extra?: unknown;
      rejectValue?: unknown;
      serializedErrorType?: unknown;
      pendingMeta?: unknown;
      fulfilledMeta?: unknown;
      rejectedMeta?: unknown;
    }
  >
) {
  throw new Error("Function not implemented.");
}

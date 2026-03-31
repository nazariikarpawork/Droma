import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { RootState } from "../store";
export interface Client {
  id: number;
  name: string;
  age: number;
  yearsOfTraining: string;
  completedWorkouts: number;
}

export interface Program {
  id: string;
  title: string;
  goal: string;
  image: string;
}

export interface UpdateExerciseDescriptionData {
  programId: string;
  week_number: number;
  week_day: string;
  exercise_description: string;
}

export interface CreateProgramData {
  title: string;
  goal: string;
  image: string;
}

export interface AddAudioForDayData {
  week: number;
  programId: string;
  week_day: string;
  audio_ids: string[];
}

interface ProgramState {
  programs: Program[];
  popularPrograms: Program[];
  currentProgram: Program | null;
  freeAudio: any;
  isFreeAudioLoading: boolean;
  intensities: any;
  isLoading: boolean;
  isPopularProgramsLoading: boolean;
  isError: boolean;
  errorMessage: string;
  haveUserProgram: boolean;
  popularProgramsError: string;
}

const initialState: ProgramState = {
  programs: [],
  haveUserProgram: false,
  popularPrograms: [],
  currentProgram: null,
  isLoading: false,
  isPopularProgramsLoading: false,
  isError: false,
  errorMessage: "",
  popularProgramsError: "",
  isFreeAudioLoading: false,
  freeAudio: [],
  intensities: [],
};

export const createProgram = createAsyncThunk(
  "program/create",
  async (formData: FormData, { getState, dispatch, rejectWithValue }) => {
    try {
      const token = (getState() as RootState).user.userInfo?.token;
      const response = await fetch(
        "https://backend-wn2t.onrender.com/api/createProgram",
        {
          method: "POST",
          headers: {
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const newProgram = await response.json();

      dispatch(fetchTrainerPrograms());

      return newProgram;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

export const refreshToken = createAsyncThunk(
  "user/refreshToken",
  async (_, thunkAPI) => {
    const refreshToken = localStorage.getItem("refreshToken");
    if (!refreshToken) {
      throw new Error("No refresh token available");
    }
    try {
      const response = await fetch(
        "https://backend-wn2t.onrender.com/api/refresh-token",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${refreshToken}`,
          },
        }
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to refresh token");
      }

      localStorage.setItem("token", data.accessToken);
      localStorage.setItem("refreshToken", data.refreshToken);

      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const fetchTrainerPrograms = createAsyncThunk(
  "program/fetchTrainerPrograms",
  async (_, { getState, dispatch, rejectWithValue }) => {
    const token = (getState() as RootState).user.userInfo?.token;

    if (!token) {
      return rejectWithValue("Токен не знайдено");
    }

    try {
      const response = await fetch(
        "https://backend-wn2t.onrender.com/api/getTrainerPrograms",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
      }

      return await response.json();
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

export const deleteProgram = createAsyncThunk(
  "program/deleteProgram",
  async (programId: string, { getState, rejectWithValue }) => {
    const token = (getState() as RootState).user.userInfo?.token;

    if (!token) {
      return rejectWithValue("Токен не знайдено");
    }

    try {
      const response = await fetch(
        `https://backend-wn2t.onrender.com/api/deleteProgram/${programId}`,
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

      return programId;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);
export const fetchTrainerProgramById = createAsyncThunk(
  "program/fetchTrainerProgramById",
  async (programId: string, { getState, rejectWithValue }) => {
    const token = (getState() as RootState).user.userInfo?.token;
    if (!token) {
      return rejectWithValue("Токен не знайдено");
    }

    try {
      const url = `https://backend-wn2t.onrender.com/api/getTrainerProgramsById/${programId}`;
      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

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

export const fetchFreeAudioOnWeek = createAsyncThunk(
  "program/fetchFreeAudioOnWeek",
  // Annotated so the thunk's argument type is inferred as the payload rather than void,
  // which a typed dispatch rejects at the call site.
  async (
    { weekId, weekNumber, weekDay }: { weekId: number; weekNumber: number; weekDay: string },
    { getState, rejectWithValue }
  ) => {
    const token = (getState() as RootState).user.userInfo?.token;
    if (!token) {
      return rejectWithValue("Token not found");
    }

    try {
      const url = `https://backend-wn2t.onrender.com/api/getFreeAudioOnWeek/${weekId}&${weekNumber}&${weekDay}`;
      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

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

export const addAudioForDay = createAsyncThunk(
  "program/addAudioForDay",
  async (audioData: AddAudioForDayData, { getState, rejectWithValue }) => {
    try {
      const token = (getState() as RootState).user.userInfo?.token;
      if (!token) {
        throw new Error("Token not found");
      }

      const response = await fetch(
        "https://backend-wn2t.onrender.com/api/addAudioForDay",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(audioData),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to add audio for day");
      }

      return await response.json();
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

export const deleteAudioForDay = createAsyncThunk(
  "program/deleteAudioForDay",
  async (
    audioData: {
      week: number;
      programId: string;
      week_day: string;
      audio_ids: string[];
    },
    { getState, rejectWithValue }
  ) => {
    try {
      const token = (getState() as RootState).user.userInfo?.token;
      if (!token) {
        throw new Error("Token not found");
      }

      const response = await fetch(
        "https://backend-wn2t.onrender.com/api/deleteAudioForDay",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(audioData),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to delete audio for day");
      }

      return await response.json();
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

export const updateProgram = createAsyncThunk(
  "program/updateOrDeleteWeeks",
  async (
    { updatedProgram, programId }: { updatedProgram: any; programId: string },
    { getState, rejectWithValue }
  ) => {
    try {
      const token = (getState() as RootState).user.userInfo?.token;
      if (!token) {
        throw new Error("Token not found");
      }

      const response = await fetch(
        `https://backend-wn2t.onrender.com/api/updateOrDeleteWeeks/${programId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(updatedProgram),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Error updating program:", errorData);
        throw new Error(
          errorData.message || "Failed to update exercise description"
        );
      }

      return await response.json();
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

export const addProgramWeek = createAsyncThunk(
  "program/addWeeks",
  async (newWeek: any, { getState, rejectWithValue }) => {
    try {
      const token = (getState() as RootState).user.userInfo?.token;

      if (!token) {
        throw new Error("Token not found");
      }

      const response = await fetch(
        "https://backend-wn2t.onrender.com/api/addWeeks",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(newWeek),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to add new week");
      }

      return await response.json();
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

export const deleteWeeks = createAsyncThunk(
  "program/deleteWeeks",
  async (
    { programId, weeks }: { programId: string; weeks: number[] },
    { getState, rejectWithValue }
  ) => {
    const token = (getState() as RootState).user.userInfo?.token;

    if (!token) {
      return rejectWithValue("Token not found");
    }

    try {
      const response = await fetch(
        `https://backend-wn2t.onrender.com/api/deleteWeeks/${programId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ weeks }),
        }
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      return weeks;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

export const fetchAllProgramIntensity = createAsyncThunk(
  "program/fetchAllIntensity",
  async (_, { getState, rejectWithValue }) => {
    const token = (getState() as RootState).user.userInfo?.token;

    if (!token) {
      return rejectWithValue("Token not found");
    }

    try {
      const response = await fetch(
        "https://backend-wn2t.onrender.com/api/getAllProgramIntensity",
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

export const fetchPopularPrograms = createAsyncThunk(
  "program/fetchPopularPrograms",
  async (_, { getState, rejectWithValue }) => {
    const token = (getState() as RootState).user.userInfo?.token;

    if (!token) {
      return rejectWithValue("Токен не знайдено");
    }

    try {
      const response = await fetch(
        "https://backend-wn2t.onrender.com/api/popularPrograms",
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

const programSlice = createSlice({
  name: "program",
  initialState,
  reducers: {
    clearCurrentProgram: (state) => {
      state.currentProgram = null;
    },
    clearFreeAudio: (state) => {
      state.freeAudio = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllProgramIntensity.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAllProgramIntensity.fulfilled, (state, action) => {
        state.isLoading = false;
        state.intensities = action.payload;
      })
      .addCase(fetchAllProgramIntensity.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(updateProgram.fulfilled, (state, { payload }) => {
        state.isLoading = false;
        state.currentProgram = payload;
      })
      .addCase(updateProgram.rejected, (state, action) => {
        state.isLoading = false;
        state.errorMessage = action.payload as string;
      })
      .addCase(updateProgram.pending, (state, action) => {
        state.isLoading = true;
        state.currentProgram = [];
      })
      .addCase(fetchFreeAudioOnWeek.fulfilled, (state, action) => {
        state.isFreeAudioLoading = false;
        state.freeAudio = action.payload;
      })
      .addCase(fetchFreeAudioOnWeek.pending, (state, action) => {
        state.isFreeAudioLoading = true;
        state.freeAudio = action.payload;
      })
      .addCase(fetchFreeAudioOnWeek.rejected, (state, action) => {
        state.isFreeAudioLoading = false;
        state.isError = true;
        state.errorMessage = action.payload as string;
      })
      .addCase(addAudioForDay.pending, (state) => {
        // state.isLoading = true;
      })
      .addCase(addAudioForDay.fulfilled, (state, action) => {
        // state.isLoading = false;
      })
      .addCase(addAudioForDay.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload as string;
      })
      .addCase(addProgramWeek.pending, (state) => {})
      .addCase(addProgramWeek.rejected, (state, action) => {
        state.isError = true;
        state.errorMessage = action.payload as string;
      })
      .addCase(addProgramWeek.fulfilled, (state) => {})
      .addCase(deleteAudioForDay.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload as string;
      })
      .addCase(createProgram.pending, (state) => {
        state.isLoading = false;
      })
      .addCase(createProgram.fulfilled, (state, action) => {
        state.isLoading = false;
        fetchTrainerPrograms();
      })
      .addCase(createProgram.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload as string;
      })
      .addCase(fetchTrainerPrograms.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })
      .addCase(fetchTrainerPrograms.fulfilled, (state, action) => {
        state.isLoading = false;
        state.programs = action.payload;
      })
      .addCase(fetchTrainerPrograms.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload as string;
      })
      .addCase(deleteProgram.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteProgram.fulfilled, (state, action) => {
        state.isLoading = false;
      })
      .addCase(deleteProgram.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload as string;
      })
      .addCase(fetchTrainerProgramById.pending, (state) => {
        state.haveUserProgram = true;
        state.isLoading = true;
      })
      .addCase(fetchTrainerProgramById.fulfilled, (state, { payload }) => {
        state.haveUserProgram = true;
        state.currentProgram = payload;
      })
      .addCase(fetchTrainerProgramById.rejected, (state, action) => {
        state.isError = true;
        state.currentProgram = [];
        state.errorMessage = action.payload as string;
      })
      .addCase(refreshToken.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(refreshToken.fulfilled, (state, action) => {
        state.isLoading = false;
        state.userInfo = {
          ...state.userInfo,
          token: action.payload.accessToken,
        };
      })
      .addCase(refreshToken.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.error.message || "Не вдалося оновити токен";
      })
      .addCase(fetchPopularPrograms.pending, (state) => {
        state.isPopularProgramsLoading = true;
        state.isError = false;
        state.errorMessage = "";
        state.popularProgramsError = "";
      })
      .addCase(fetchPopularPrograms.fulfilled, (state, action) => {
        state.isPopularProgramsLoading = false;
        state.popularPrograms = action.payload;
      })
      .addCase(fetchPopularPrograms.rejected, (state, action) => {
        state.isPopularProgramsLoading = false;
        state.isError = true;
        state.popularProgramsError = action.payload as string;
      })
      .addCase(deleteWeeks.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteWeeks.fulfilled, (state, action) => {
        state.isLoading = false;
      })
      .addCase(deleteWeeks.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload;
      });
  },
});

export const { clearCurrentProgram } = programSlice.actions;
export const { clearFreeAudio } = programSlice.actions;

export default programSlice.reducer;

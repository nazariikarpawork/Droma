import { API_URL } from "@/redux/api";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { ModifyUpdateWeeks, modifyDays } from "@/helpers";
import { RootState } from "../store";
export interface Client {
  id: number;
  name: string;
  age: number;
  yearsOfTraining: string;
  completedWorkouts: number;
}

// A program document as the backend returns it (droma-backend models/Program.ts).
export interface Program {
  _id: string;
  title: string;
  goal: string;
  description: string;
  code: string;
  trainerId: string;
  imageUrl: string;
  createdAt: string;
  updatedAt: string;
}

export interface TrainerProgramsResponse {
  programs: Program[];
  programCount: number;
}

export interface CreateProgramResponse {
  message: string;
  program: Program;
}

export interface ProgramAudioTrack {
  id: string;
  /** null when the track was deleted (and, before a backend fix, for names without an extension). */
  trackName: string | null;
}

export interface ProgramDay {
  week_day: string;
  exercise_description: string;
  sprintsRecommended: boolean;
  intensity_id: string | null;
  intensity_title: string | null;
  createdAt: string;
  audioTracks: ProgramAudioTrack[];
  distance: number;
}

export interface ProgramWeek {
  week_number: number;
  program_id: string;
  days: ProgramDay[];
}

// getTrainerProgramsById
export interface ProgramDetails {
  programs: Program;
  weeksArray: ProgramWeek[];
}

// updateOrDeleteWeeks (a 207 adds `errors`)
export interface UpdateProgramResponse {
  message: string;
  programs: Program;
  currentWeeks: ProgramWeek[];
  success: boolean;
  errors?: unknown[];
}

export interface ProgramIntensity {
  _id: string;
  title: string;
  type?: string;
  description?: string;
  default: boolean;
}

export interface FreeAudioTrack {
  id: string;
  trackName: string;
  duration: string;
}

export interface PopularProgramShare {
  title: string;
  percentage: number;
}

// mostPopularTrainersPrograms sends a bare array when there is no "Others" bucket,
// and wraps the list in `mostPopularPrograms` when there is.
export type PopularProgramsResponse =
  | PopularProgramShare[]
  | { mostPopularPrograms: PopularProgramShare[] };

interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
}

export interface AddProgramWeekData {
  week_number: number;
  programId: string;
  days: ReturnType<typeof modifyDays>;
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
  // `[]` until getTrainerPrograms first resolves.
  programs: TrainerProgramsResponse | [];
  popularPrograms: PopularProgramsResponse;
  // The fetched program, replaced by the updateOrDeleteWeeks payload after a save;
  // `[]` while a save is in flight or after a failed fetch.
  currentProgram: ProgramDetails | UpdateProgramResponse | [] | null;
  // The pending case stores the (absent) payload, so this is undefined while loading.
  freeAudio: FreeAudioTrack[] | undefined;
  isFreeAudioLoading: boolean;
  intensities: ProgramIntensity[];
  isLoading: boolean;
  isPopularProgramsLoading: boolean;
  isError: boolean;
  errorMessage: string;
  haveUserProgram: boolean;
  popularProgramsError: string;
  // Written by some reducers but absent from initialState.
  error?: string | null;
  userInfo?: { token: string };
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
        `${API_URL}/createProgram`,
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

      const newProgram = (await response.json()) as CreateProgramResponse;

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
        `${API_URL}/refresh-token`,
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

      return data as RefreshTokenResponse;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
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
        `${API_URL}/getTrainerPrograms`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // An error body used to be stored as the program list: an empty page
      // with an undefined count.
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || errorData.error || "Failed to load programs");
      }

      return (await response.json()) as TrainerProgramsResponse;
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
        `${API_URL}/deleteProgram/${programId}`,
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
      const url = `${API_URL}/getTrainerProgramsById/${programId}`;
      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      return (await response.json()) as ProgramDetails;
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
    { weekId, weekNumber, weekDay }: { weekId: string; weekNumber: number; weekDay: string },
    { getState, rejectWithValue }
  ) => {
    const token = (getState() as RootState).user.userInfo?.token;
    if (!token) {
      return rejectWithValue("Token not found");
    }

    try {
      const url = `${API_URL}/getFreeAudioOnWeek/${weekId}&${weekNumber}&${weekDay}`;
      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      return (await response.json()) as FreeAudioTrack[];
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
        `${API_URL}/addAudioForDay`,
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
        `${API_URL}/deleteAudioForDay`,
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
    { updatedProgram, programId }: { updatedProgram: ModifyUpdateWeeks; programId: string },
    { getState, rejectWithValue }
  ) => {
    try {
      const token = (getState() as RootState).user.userInfo?.token;
      if (!token) {
        throw new Error("Token not found");
      }

      const response = await fetch(
        `${API_URL}/updateOrDeleteWeeks/${programId}`,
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

      return (await response.json()) as UpdateProgramResponse;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

export const addProgramWeek = createAsyncThunk(
  "program/addWeeks",
  async (newWeek: AddProgramWeekData, { getState, rejectWithValue }) => {
    try {
      const token = (getState() as RootState).user.userInfo?.token;

      if (!token) {
        throw new Error("Token not found");
      }

      const response = await fetch(
        `${API_URL}/addWeeks`,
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
        `${API_URL}/deleteWeeks/${programId}`,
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
        `${API_URL}/getAllProgramIntensity`,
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

      return (await response.json()) as ProgramIntensity[];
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
        `${API_URL}/popularPrograms`,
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

      const data = (await response.json()) as PopularProgramsResponse;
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
      .addCase(updateProgram.pending, (state) => {
        // currentProgram stays: clearing it blanked the title and breadcrumb
        // for the whole save, and for good if the save failed.
        state.isLoading = true;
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
      .addCase(createProgram.fulfilled, (state) => {
        // The thunk itself dispatches fetchTrainerPrograms; calling it here
        // only built an action and dropped it.
        state.isLoading = false;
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
        state.errorMessage = action.payload as string;
      });
  },
});

export const { clearCurrentProgram } = programSlice.actions;
export const { clearFreeAudio } = programSlice.actions;

export default programSlice.reducer;

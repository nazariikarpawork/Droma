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
  intensities: any;
  isLoading: boolean;
  isPopularProgramsLoading: boolean;
  isError: boolean;
  errorMessage: string;
  popularProgramsError: string;
}

const initialState: ProgramState = {
  programs: [],
  popularPrograms: [],
  currentProgram: null,
  isLoading: false,
  isPopularProgramsLoading: false,
  isError: false,
  errorMessage: "",
  popularProgramsError: "",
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
    // console.log(refreshToken, "refreshToken");
    if (!refreshToken) {
      throw new Error("No refresh token available");
    }

    console.log(refreshToken, "request");

    try {
      const response = await fetch(
        "https://backend-wn2t.onrender.com/api/refresh-token",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${refreshToken}`, // Включення refreshToken як Bearer token
          },
        }
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to refresh token");
      }

      // console.log(response, "responceRefresh");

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
        // if (response.status === 401) {
        //   // Якщо помилка 401 (неавторизований), спробуйте оновити токен
        //   const refreshAction = await dispatch(refreshToken());
        //   if (refreshToken.fulfilled.match(refreshAction)) {
        //     // Якщо оновлення токена успішне, повторіть запит
        //     const newToken = (getState() as RootState).user.userInfo?.token;
        //     const newResponse = await fetch(
        //       "https://backend-wn2t.onrender.com/api/getTrainerPrograms",
        //       {
        //         method: "GET",
        //         headers: {
        //           Authorization: `Bearer ${newToken}`,
        //         },
        //       }
        //     );
        //     if (!newResponse.ok)
        //       throw new Error("Network response was not ok after refresh");
        //     return await newResponse.json();
        //   } else {
        //     // Якщо оновлення токена не вдалося
        //     return rejectWithValue("Не вдалося оновити токен");
        //   }
        // } else {
        //   // Для інших помилок мережі
        //   throw new Error("Network response was not ok");
        // }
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
  async ({ weekId, weekNumber, weekDay }, { getState, rejectWithValue }) => {
    // Getting the token from the state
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

      // Assuming the API returns the free audio data directly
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
          method: "POST", // Check if this should be 'DELETE' and adjust accordingly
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
  "program/updateExerciseDescription",
  async (
    updateData: UpdateExerciseDescriptionData,
    { getState, rejectWithValue }
  ) => {
    try {
      const token = (getState() as RootState).user.userInfo?.token;
      if (!token) {
        throw new Error("Token not found");
      }

      const response = await fetch(
        "https://backend-wn2t.onrender.com/api/openProgram",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(updateData),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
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
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ weeks })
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
      // console.log(data, "ddd"); // Виведення даних у консоль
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
      state.freeAudio = []; // Очищення списку вільних аудіо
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
      .addCase(updateProgram.fulfilled, (state, action) => {
        // Handle the state update upon successful update
        // For example, you might want to update the current program's exercise description
      })
      .addCase(fetchFreeAudioOnWeek.fulfilled, (state, action) => {
        state.freeAudio = action.payload; // Збереження отриманих аудіо
      })
      .addCase(addAudioForDay.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addAudioForDay.fulfilled, (state, action) => {
        state.isLoading = false;
        // Можете додати логіку для оновлення стану, якщо потрібно
      })
      .addCase(addAudioForDay.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload as string;
      })
      .addCase(deleteAudioForDay.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteAudioForDay.fulfilled, (state, action) => {
        state.isLoading = false;
        // Handle the state update upon successful deletion
        // For example, you might want to remove the audio ID from the current program's audio list
      })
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
        // Trigger refetch of the program list
        fetchTrainerPrograms(); // Dispatch this action to refresh the program list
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
        // state.programs = state.programs.filter(
        //   program => program.id !== action.payload
        // );
      })
      .addCase(deleteProgram.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload as string;
      })
      .addCase(fetchTrainerProgramById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchTrainerProgramById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentProgram = action.payload;
      })
      .addCase(fetchTrainerProgramById.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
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
        state.isLoading = true; // Set loading state
      })
      .addCase(deleteWeeks.fulfilled, (state, action) => {
        state.isLoading = false;
        // Here you might want to update the state to reflect the deletion
        // For example, remove the week from a list of weeks, if applicable
        // state.weeks = state.weeks.filter(week => week.number !== action.payload);
      })
      .addCase(deleteWeeks.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload; // Capture the error message
      });
  },
});

export const { clearCurrentProgram } = programSlice.actions;
export const { clearFreeAudio } = programSlice.actions;

export default programSlice.reducer;

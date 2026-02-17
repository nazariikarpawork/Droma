import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { RootState } from "../store";

// types/program.types.ts або в іншому відповідному місці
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

export interface CreateProgramData {
  title: string;
  goal: string;
  image: string;
}

// Додавання типу для стану програми
interface ProgramState {
  programs: Program[];
  currentProgram: Program | null;
  isLoading: boolean;
  isError: boolean;
  errorMessage: string;
}

const initialState: ProgramState = {
  programs: [],
  currentProgram: null,
  isLoading: false,
  isError: false,
  errorMessage: "",
};

export const createProgram = createAsyncThunk(
  "program/create",
  async (formData: FormData, { getState, dispatch, rejectWithValue }) => {
    try {
      const token = (getState() as RootState).user.userInfo?.token;
      const response = await fetch(
        "https://droma-app-backend.onrender.com/api/createProgram",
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

      // Dispatch the fetchTrainerPrograms action to refresh the program list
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
    console.log(refreshToken, 'refreshToken')
    if (!refreshToken) {
      throw new Error("No refresh token available");
    }

    try {
      const response = await fetch("https://droma-app-backend.onrender.com/api/refresh-token", { 
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${refreshToken}`, // Включення refreshToken як Bearer token
        },
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to refresh token");
      }

      console.log(response, 'responceRefresh')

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

    // Перевірка на наявність токена
    if (!token) {
      return rejectWithValue("Токен не знайдено");
    }

    try {
      const response = await fetch(
        "https://droma-app-backend.onrender.com/api/getTrainerPrograms",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        if (response.status === 401) {
          // Якщо помилка 401 (неавторизований), спробуйте оновити токен
          const refreshAction = await dispatch(refreshToken());
          if (refreshToken.fulfilled.match(refreshAction)) {
            // Якщо оновлення токена успішне, повторіть запит
            const newToken = (getState() as RootState).user.userInfo?.token;
            const newResponse = await fetch(
              "https://droma-app-backend.onrender.com/api/getTrainerPrograms",
              {
                method: "GET",
                headers: {
                  Authorization: `Bearer ${newToken}`,
                },
              }
            );
            if (!newResponse.ok) throw new Error("Network response was not ok after refresh");
            return await newResponse.json();
          } else {
            // Якщо оновлення токена не вдалося
            return rejectWithValue("Не вдалося оновити токен");
          }
        } else {
          // Для інших помилок мережі
          throw new Error("Network response was not ok");
        }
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
        `https://droma-app-backend.onrender.com/api/deleteProgram/${programId}`,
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
      const url = `https://droma-app-backend.onrender.com/api/getTrainerProgramsById/${programId}`;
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

const programSlice = createSlice({
  name: "program",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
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
      });
  },
});

export default programSlice.reducer;

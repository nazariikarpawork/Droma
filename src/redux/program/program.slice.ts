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

export const fetchTrainerPrograms = createAsyncThunk(
  "program/fetchTrainerPrograms",
  async (_, { getState, rejectWithValue }) => {
    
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
      });
  },
});

export default programSlice.reducer;

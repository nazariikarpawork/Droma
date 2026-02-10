import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store";

// Визначення типу клієнта
export interface Client {
  id: string;
  name: string;
  age: number;
  // Додайте інші поля, які є в об'єктах клієнта
}

// Стан програми
export interface ProgramState {
  clients: Client[];
  isLoading: boolean;
  isError: boolean;
  errorMessage: string;
}

// Інтерфейс для даних створення програми
export interface CreateProgramData {
  title: string;
  goal: string;
  image: string;
}

// Асинхронна дія для отримання всіх клієнтів
export const fetchAllClients = createAsyncThunk<Client[], void, {
    state: RootState;
    rejectValue: string;
  }>(
    "client/fetchAllClients",
    async (_, { getState, rejectWithValue }) => {
      const token = (getState() as RootState).user.userInfo?.token;
  
      if (!token) {
        return rejectWithValue("User not authenticated");
      }
  
      try {
        const response = await fetch(
          "https://droma-app-backend.onrender.com/api/getAllTrainerUsers",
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
  
        console.log("Fetched Client Data:", data); // Логування отриманих даних
        return data;
      } catch (error) {
        console.error("Error fetching data:", error); 
        return rejectWithValue(
          error instanceof Error ? error.message : "Unknown error"
        );
      }
    }
  );
  

// Початковий стан
const initialState: ProgramState = {
  clients: [],
  isLoading: false,
  isError: false,
  errorMessage: "",
};

// Створення слайсу
const clientSlice = createSlice({
    name: "client",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
      builder
        .addCase(fetchAllClients.pending, (state) => {
          state.isLoading = true;
          state.isError = false;
          state.errorMessage = "";
        })
        .addCase(fetchAllClients.fulfilled, (state, action: PayloadAction<Client[]>) => {
          state.isLoading = false;
          state.clients = action.payload;
        })
        .addCase(fetchAllClients.rejected, (state, action: PayloadAction<string | undefined>) => {
          state.isLoading = false;
          state.isError = true;
          // Перевірка на undefined для payload
          state.errorMessage = action.payload ?? "An unknown error occurred";
        });
    },
  });

export default clientSlice.reducer;

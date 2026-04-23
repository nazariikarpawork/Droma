import { API_URL } from "@/redux/api";
import { createSlice, createAsyncThunk, createAction } from "@reduxjs/toolkit";
import type { ClientUserProfile, Pace } from "@/redux/client/client.slice";

/** The backend's stand-in for a value it has nothing for. */
type Placeholder = "-";

export interface ClientDetailsProfile extends Omit<ClientUserProfile, "goalPace"> {
  age: number | Placeholder;
  /** Avatar URL, or "-". */
  avatar: string;
  /** Goal pace of the latest workout. */
  goalPace: Pace | Placeholder;
  /** Goal of the selected program, or "-". */
  goal: string;
}

export interface TrainingInNumbers {
  completedWorkoutsCount: number | Placeholder;
  averagePace: Pace | Placeholder;
  monthsOfTraining: number | Placeholder;
}

/** The client's program card, or the reason there isn't one. */
export type SelectedProgramInfo =
  | {
      title: string;
      description: string;
      goal: string;
      code: string;
      id: string;
      image: string;
      message?: undefined;
    }
  | { message: string; title?: undefined };

export interface ProgressSeries {
  labels: string[];
  data: number[];
}

/** today: one point per checkpoint; week/month/year: distance per day or month. */
export interface ProgressCharts {
  today: ProgressSeries;
  week: ProgressSeries;
  month: ProgressSeries;
  year: ProgressSeries;
}

/** GET /getTrainersUser/:userId */
export interface ClientDetails {
  Profile: ClientDetailsProfile;
  TrainingInNumbers: TrainingInNumbers;
  SelectedProgram: SelectedProgramInfo;
  Progress: ProgressCharts;
}

export interface ClientRef {
  name: string;
  id: string;
}

export interface ProgramWeekSummary {
  week_number: number;
  program_id: string;
  /** "YYYY-MM-DD"; null when the week has no Monday (start) or Sunday (end). */
  startDate: string | null;
  endDate: string | null;
  status: "not started" | "in process" | "completed";
}

/** GET /getAllProgramWeeks/:userId */
export interface ProgramWeeks {
  clientInfo: ClientRef;
  weeksSummaryArray: ProgramWeekSummary[];
}

export interface DayTrainingData {
  avgPace?: string | null;
  distance?: number;
  completed?: boolean;
  intensity: string | null;
}

export interface ProgramWeekDay {
  programsDayId: string;
  week_day: string;
  exercise_description?: string;
  sprintsRecommended: boolean;
  createdAt: string;
  intensity_id: string | null;
  intensity_title: string | null;
  trainingData: DayTrainingData[];
}

export interface ProgramWeekDetail {
  week_number: number;
  program_id: string;
  days: ProgramWeekDay[];
}

/** GET /getWeekOpen/:userId&:week */
export interface WeekOpen {
  clientInfo: ClientRef;
  /** Absent when the program has no such week. */
  currentWeek?: ProgramWeekDetail;
  /** "DD.MM.YY", taken from the week's Monday; null without one. */
  date: { start: string | null; end: string | null };
}

interface ClientInfoState {
  clientData: ClientDetails | null;
  programWeeks: ProgramWeeks | null;
  isLoading: boolean;
  isError: boolean;
  errorMessage: string;
}

const initialState: ClientInfoState = {
  clientData: null,
  programWeeks: null,
  isLoading: false,
  isError: false,
  errorMessage: "",
};

const getToken = () => localStorage.getItem("token");

export const fetchClientInfo = createAsyncThunk<
  ClientDetails,
  string,
  { rejectValue: string }
>(
  "clientInfo/fetchClientInfo",
  async (userId: string, { getState, dispatch, rejectWithValue }) => {
    try {
      const token = getToken();
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };

      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const response = await fetch(
        `${API_URL}/getTrainersUser/${userId}`,
        {
          method: "GET",
          headers: headers,
        }
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data: ClientDetails = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

export const getAllProgramWeeks = createAsyncThunk<
  ProgramWeeks,
  string,
  { rejectValue: string }
>(
  "clientInfo/getAllProgramWeeks",
  async (userId: string, { getState, dispatch, rejectWithValue }) => {
    try {
      const token = getToken();
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };

      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const response = await fetch(
        `${API_URL}/getAllProgramWeeks/${userId}`,
        {
          method: "GET",
          headers: headers,
        }
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data: ProgramWeeks = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

export const fetchWeekOpen = createAsyncThunk<
  WeekOpen,
  { userId: string; week: string },
  { rejectValue: string }
>(
  "clientInfo/fetchWeekOpen",
  // Both come straight from the URL path.
  async (
    { userId, week }: { userId: string; week: string },
    { getState, dispatch, rejectWithValue }
  ) => {
    try {
      const token = getToken();
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };

      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const response = await fetch(
        `${API_URL}/getWeekOpen/${userId}&${week}`,
        {
          method: "GET",
          headers: headers,
        }
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data: WeekOpen = await response.json();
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
  initialState,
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
      })
      // The thunks reject with rejectWithValue(message), so the reason is in
      // action.payload; action.error.message is always the generic "Rejected".
      .addCase(fetchClientInfo.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = (action.payload as string | undefined) ?? "Failed to fetch client info.";
      })
      .addCase(clearClientData, (state) => {
        state.clientData = null;
      })
      .addCase(getAllProgramWeeks.pending, (state) => {
        state.isLoading = true; 
      })
      .addCase(getAllProgramWeeks.fulfilled, (state, action) => {
        state.isLoading = false;
        state.programWeeks = action.payload; 
      })
      .addCase(getAllProgramWeeks.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = (action.payload as string | undefined) ?? "Failed to fetch program weeks.";
      })
      .addCase(fetchWeekOpen.pending, (state) => {

      })
      .addCase(fetchWeekOpen.fulfilled, (state, action) => {

      })
      .addCase(fetchWeekOpen.rejected, (state, action) => {
        state.isError = true;
        state.errorMessage = (action.payload as string | undefined) ?? "Failed to fetch week open data.";
      });
  },

});

export default clientInfoSlice.reducer;

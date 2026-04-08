import { API_URL } from "@/redux/api";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

interface CoachData {
  avatar: string;
  _id: string;
  provider: string;
  role: string;
  email: string;
  profile: {
    fullname: string;
  };
  active: boolean;
  clubs: any[];
  code: string;
  createdAt: string;
  updatedAt: string;
  status: string;
  trainerId: string;
}

interface CoachState {
  data: CoachData | null;
  isLoading: boolean;
  isError: boolean;
  errorMessage: string;
}

const initialState: CoachState = {
  data: null,
  isLoading: false,
  isError: false,
  errorMessage: "",
};

const getToken = () => localStorage.getItem("token");

const apiBaseURL = API_URL;

const fetchWithToken = async (
  url: string,
  method: string = "GET",
  body?: any
) => {
  const token = getToken();
  if (!token) {
    throw new Error("Invalid token. Please log in.");
  }

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };

  const response = await fetch(`${apiBaseURL}/${url}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const responseData = await response.json();

  if (!response.ok) {
    throw new Error(responseData.message || "An error occurred");
  }

  return responseData;
};

export const fetchCoachData = createAsyncThunk(
  "coach/fetchCoachData",
  async (_, thunkAPI) => {
    try {
      return await fetchWithToken("user/me");
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

export const updateTrainerInfo = createAsyncThunk(
  "coach/updateTrainerInfo",
  async (formData: FormData, thunkAPI) => {
    try {
      const token = getToken();
      const response = await fetch(`${apiBaseURL}/updateTrainerInfo`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const responseData = await response.json();
      if (!response.ok) {
        throw new Error(
          responseData.message || "Failed to update trainer info"
        );
      }

      thunkAPI.dispatch(fetchCoachData());
      return responseData;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

export const changePassword = createAsyncThunk(
  "coach/changePassword",
  async (
    {
      currentPassword,
      newPassword,
      repeatNewPassword,
    }: {
      currentPassword: string;
      newPassword: string;
      repeatNewPassword: string;
    },
    thunkAPI
  ) => {
    try {
      return await fetchWithToken("password/change", "PUT", {
        currentPassword,
        newPassword,
        repeatNewPassword,
      });
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

export const coachSlice = createSlice({
  name: "coach",
  initialState,
  reducers: {
    clearCoachData: (state) => {
      state.data = null;
      state.isLoading = false;
      state.isError = false;
      state.errorMessage = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCoachData.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })
      .addCase(fetchCoachData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(fetchCoachData.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage =
          action.error.message || "Failed to fetch coach info";
      })
      .addCase(updateTrainerInfo.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })
      .addCase(updateTrainerInfo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(updateTrainerInfo.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage =
          action.error.message || "Failed to update trainer info";
      })
      .addCase(changePassword.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })
      .addCase(changePassword.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.errorMessage = "";
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage =
          action.error.message || "Failed to change password";
      });
  },
});

export const { clearCoachData } = coachSlice.actions;

export default coachSlice.reducer;

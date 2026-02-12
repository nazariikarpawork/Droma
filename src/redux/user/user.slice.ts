"use client";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

interface UserInfo {
  id: string;
  name: string;
  email: string;
  token: string;
  accessToken: string;
}

interface UserState {
  userInfo: UserInfo | null;
  isLoading: boolean;
  isError: boolean;
  errorMessage: string;
}

const initialState: UserState = {
  userInfo: null,
  isLoading: false,
  isError: false,
  errorMessage: "",
};

const fetchAuth = async (url: string, body: Object) => {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const data = await response.json();

  if (!response.ok) throw new Error(data.message || "Сталася помилка");
  return data;
};

export const loginUser = createAsyncThunk<
  UserInfo,
  { email: string; password: string }
>("user/loginUser", async (credentials, thunkAPI) => {
  const response = await fetchAuth(
    "https://droma-app-backend.onrender.com/api/auth/login",
    credentials
  );
  localStorage.setItem("token", response.accessToken); // Зберігання токена
  return response;
});

export const registerUser = createAsyncThunk<
  UserInfo,
  { email: string; password: string; fullname: string }
>("user/registerUser", async (credentials, thunkAPI) => {
  return fetchAuth(
    "https://droma-app-backend.onrender.com/api/auth/register/trainer",
    credentials
  );
});

export const uploadAvatar = createAsyncThunk(
  "user/uploadAvatar",
  async (formData: FormData, thunkAPI) => { // Explicitly defining the type of formData as FormData
    const response = await fetch(
      "https://droma-app-backend.onrender.com/api/uploadAvatar",
      {
        method: "POST",
        body: formData,
      }
    );

    const result = await response.json();
    if (!response.ok)
      throw new Error(result.message || "Помилка при завантаженні зображення");
    return result;
  }
);


export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    // Reducer for cleaning user data
    clearUser: (state) => {
      state.userInfo = null;
      state.isLoading = false;
      state.isError = false;
      state.errorMessage = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.userInfo = {
          ...action.payload,
          token: action.payload.accessToken,
        };
        // localStorage.setItem('token', action.payload.accessToken);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = "Invalid email or password. Please try again.";
        // state.errorMessage = action.error.message || "Invalid email or password. Please try again.";
      })
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        // state.userInfo = action.payload;
        // localStorage.setItem('token', action.payload.token);
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.error.message || "Сталася помилка";
      })
      .addCase(uploadAvatar.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(uploadAvatar.fulfilled, (state, action: any) => {
        state.isLoading = false;
        // state.userInfo.avatarUrl = action.payload.avatarUrl;
      })
      .addCase(uploadAvatar.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage =
          action.error.message || "Помилка при завантаженні зображення";
      });
  },
});

export const { clearUser } = userSlice.actions;

export default userSlice.reducer;

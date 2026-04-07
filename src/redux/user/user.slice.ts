"use client";
import { API_URL } from "@/redux/api";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Cookie from "js-cookie";

interface UserInfo {
  id: string;
  name: string;
  email: string;
  token: string;
  // Present on a fresh login; a session restored from localStorage has only `token`.
  accessToken?: string;
  refreshToken?: string;
}

/** /auth/login's response: the tokens plus the trainer's id. */
type LoginResponse = UserInfo & {
  accessToken: string;
  refreshToken: string;
  user: { trainerId: string };
};

const messageOf = (error: unknown) =>
  error instanceof Error ? error.message : String(error);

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

  // Validation failures come back as { errors: { body: [{ message }] } }, with
  // no top-level message.
  if (!response.ok)
    throw new Error(
      data.message ||
        data.errors?.body?.[0]?.message ||
        "Something went wrong. Please try again."
    );

  return data;
};

export const fetchUserInfo = createAsyncThunk(
  "user/fetchUserInfo",
  async (_, thunkAPI) => {
    const token = localStorage.getItem("token");

    if (!token) {
      throw new Error("Invalid email or password. Please try again.");
    }

    try {
      const response = await fetch(
        `${API_URL}/user/me`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch user info");
      }

      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(messageOf(error));
    }
  }
);

export const changePassword = createAsyncThunk(
  "user/changePassword",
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
    const token = localStorage.getItem("token");

    if (!token) {
      throw new Error("No access token available");
    }

    try {
      const response = await fetch(
        `${API_URL}/password/change`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            currentPassword,
            newPassword,
            repeatNewPassword,
          }),
        }
      );

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to change password");
      }

      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(messageOf(error));
    }
  }
);

export const loginUser = createAsyncThunk<
  LoginResponse,
  { email: string; password: string }
>("user/loginUser", async (credentials, thunkAPI) => {
  const response = await fetchAuth(
    `${API_URL}/auth/login`,
    credentials
  );
  localStorage.setItem("token", response.accessToken);
  localStorage.setItem("refreshToken", response.refreshToken);
  return response;
});

export const registerUser = createAsyncThunk<
  UserInfo,
  { email: string; password: string; fullname: string }
>("user/registerUser", async (credentials, thunkAPI) => {
  return fetchAuth(
    `${API_URL}/auth/register/trainer`,
    credentials
  );
});

/**
 * Last registration step: sign in with the credentials from step one, then
 * upload the avatar as that user. The backend identifies the avatar's owner by
 * the access token, so the upload has to come after the login — it used to be
 * sent first, without a token, and was rejected every time.
 *
 * The user only counts as signed in once both succeed, so the header's first
 * coach-data fetch already sees the new avatar.
 */
export const completeRegistration = createAsyncThunk<
  LoginResponse,
  { email: string; password: string; avatar: File }
>("user/completeRegistration", async ({ email, password, avatar }) => {
  const session = await fetchAuth(
    `${API_URL}/auth/login`,
    { email, password }
  );
  localStorage.setItem("token", session.accessToken);
  localStorage.setItem("refreshToken", session.refreshToken);

  const formData = new FormData();
  formData.append("avatar", avatar);

  const response = await fetch(
    `${API_URL}/uploadAvatar`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${session.accessToken}` },
      body: formData,
    }
  );
  const result = await response.json();
  if (!response.ok)
    throw new Error(result.message || "Could not upload the avatar");

  return session;
});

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

      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(messageOf(error));
    }
  }
);

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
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
          id: action.payload.user.trainerId,
          refreshToken: action.payload.refreshToken,
        };
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = "Invalid email or password. Please try again.";
      })
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.error.message || "Сталася помилка";
      })
      .addCase(completeRegistration.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(completeRegistration.fulfilled, (state, action) => {
        state.isLoading = false;
        state.userInfo = {
          ...action.payload,
          token: action.payload.accessToken,
          id: action.payload.user.trainerId,
          refreshToken: action.payload.refreshToken,
        };
      })
      .addCase(completeRegistration.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage =
          action.error.message || "Could not finish registration";
      })
      .addCase(refreshToken.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(refreshToken.fulfilled, (state, action) => {
        state.isLoading = false;
        // Only ever dispatched for a signed-in session (see auth.tsx).
        if (state.userInfo) state.userInfo.token = action.payload.accessToken;
      })
      .addCase(refreshToken.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.error.message || "Не вдалося оновити токен";
      })
      .addCase(fetchUserInfo.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })
      .addCase(fetchUserInfo.fulfilled, (state, action) => {
        state.isLoading = false;
        if (state.userInfo) state.userInfo.id = action.payload._id;
      })
      .addCase(fetchUserInfo.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage =
          action.error.message ||
          "Не вдалося отримати інформацію про користувача";
      })
      .addCase(changePassword.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(changePassword.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.error.message || "Помилка при зміні паролю";
      });
  },
});

export const { clearUser } = userSlice.actions;

export default userSlice.reducer;

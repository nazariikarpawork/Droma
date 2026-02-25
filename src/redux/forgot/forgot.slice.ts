import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { RootState } from "../store";

interface ForgotPasswordArgs {
  email: string;
}

interface VerifyCodeArgs {
  code: string;
}

interface ResetPasswordArgs {
  email: string;
  newPassword: string;
}

export const sendCode = createAsyncThunk(
  "password/sendCode",
  async ({ email }: ForgotPasswordArgs, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "https://backend-wn2t.onrender.com/api/password/forgot/sendCode",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to send code");
      }

      return await response.json();
    } catch (error) {
      if (error instanceof Error && error.message) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue("An unknown error occurred");
    }
  }
);

export const verifyCode = createAsyncThunk(
  "password/verifyCode",
  async ({ code }: VerifyCodeArgs, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "https://backend-wn2t.onrender.com/api/password/verificateCode",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ code }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to verify code");
      }

      return await response.json();
    } catch (error) {
      if (error instanceof Error && error.message) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue("An unknown error occurred");
    }
  }
);

export const resetPassword = createAsyncThunk(
  "password/resetPassword",
  async ({ email, newPassword }: ResetPasswordArgs, { rejectWithValue }) => {
    // console.log(email, newPassword, "dick");
    console.log("Email:", email);
    console.log("New Password:", newPassword);
    try {
      const response = await fetch(
        "https://backend-wn2t.onrender.com/api/password/resetPassword",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({ email, newPassword }),
        }
      );

      if (!response.ok) {
        // console.log(email, newPassword, "dick");
        throw new Error("Failed to reset password");
      }

      return await response.json();
    } catch (error) {
      if (error instanceof Error && error.message) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue("An unknown error occurred");
    }
  }
);

const passwordSlice = createSlice({
  name: "password",
  initialState: {
    isLoading: false,
    error: null as string | null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(sendCode.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(sendCode.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(sendCode.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      })
      .addCase(verifyCode.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(verifyCode.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(verifyCode.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      })
      .addCase(resetPassword.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(resetPassword.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      });
  },
});

export default passwordSlice.reducer;

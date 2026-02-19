"use client";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Cookie from "js-cookie";

interface UserInfo {
  id: string;
  name: string;
  email: string;
  token: string;
  accessToken: string;
  refreshToken?: string; 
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

// export const fetchUserInfo = createAsyncThunk(
//   "user/fetchUserInfo",
//   async (_, thunkAPI) => {
//     const token = localStorage.getItem("token");

//     if (!token) {
//       throw new Error("Invalid email or password. Please try again.");
//     }

//     try {
//       const response = await fetch(
//         "https://backend-wn2t.onrender.com/api/user/me",
//         {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       const data = await response.json();
//       if (!response.ok) {
//         throw new Error(data.message || "Failed to fetch user info");
//       }

//       return data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(error.message);
//     }
//   }
// );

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
        "https://backend-wn2t.onrender.com/api/password/change",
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
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const loginUser = createAsyncThunk<
  UserInfo,
  { email: string; password: string }
>("user/loginUser", async (credentials, thunkAPI) => {
  const response = await fetchAuth(
    "https://backend-wn2t.onrender.com/api/auth/login",
    credentials
  );
  // console.log(response, 'DATA')
  localStorage.setItem("token", response.accessToken);
  localStorage.setItem("refreshToken", response.refreshToken);
  // console.log(response, 'ddd')
  return response;
});

// export const loginUser = createAsyncThunk<
//   UserInfo,
//   { email: string; password: string }
// >("user/loginUser", async (credentials, thunkAPI) => {
//   const response = await fetchAuth(
//     "https://backend-wn2t.onrender.com/api/auth/login",
//     credentials
//   );

//   // Store tokens in cookies instead of localStorage
//   Cookie.set('token', response.accessToken, { expires: 7 }); // Expires in 7 days
//   Cookie.set('refreshToken', response.refreshToken, { expires: 7 });
//     console.log(response, 'login data')
//   return response;
// });

export const registerUser = createAsyncThunk<
  UserInfo,
  { email: string; password: string; fullname: string }
>("user/registerUser", async (credentials, thunkAPI) => {
  return fetchAuth(
    "https://backend-wn2t.onrender.com/api/auth/register/trainer",
    credentials
  );
});

export const uploadAvatar = createAsyncThunk(
  "user/uploadAvatar",
  async (formData: FormData, thunkAPI) => {
    const response = await fetch(
      "https://backend-wn2t.onrender.com/api/uploadAvatar",
      {
        method: "POST",
        body: formData,
      }
    );

    const result = await response.json();
    if (!response.ok) 
    // console.log(formData, "dataUpload");
    throw new Error(result.message || "Помилка при завантаженні зображення");
    return result;
  }
);

export const refreshToken = createAsyncThunk(
  "user/refreshToken",
  async (_, thunkAPI) => {
    const refreshToken = localStorage.getItem("refreshToken");
    console.log(refreshToken, "refreshToken");
    if (!refreshToken) {
      throw new Error("No refresh token available");
    }

    try {
      const response = await fetch(
        "https://backend-wn2t.onrender.com/api/refresh-token",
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

      console.log(response, "responceRefresh");

      localStorage.setItem("token", data.accessToken);
      localStorage.setItem("refreshToken", data.refreshToken);

      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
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
        console.log(action.payload, "login data");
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
      })
      .addCase(uploadAvatar.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage =
          action.error.message || "Помилка при завантаженні зображення";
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
      // .addCase(fetchUserInfo.pending, (state) => {
      //   state.isLoading = true;
      //   state.isError = false;
      //   state.errorMessage = "";
      // })
      // .addCase(fetchUserInfo.fulfilled, (state, action) => {
      //   state.isLoading = false;
      //   state.userInfo = {
      //      ...state.userInfo,
      //      id: action.payload._id
      //       // name: action.payload._
      //     };
      //   console.log('Дані користувача:', action.payload);
      // })
      // .addCase(fetchUserInfo.rejected, (state, action) => {
      //   state.isLoading = false;
      //   state.isError = true;
      //   state.errorMessage =
      //     action.error.message ||
      //     "Не вдалося отримати інформацію про користувача";
      // })
      .addCase(changePassword.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(changePassword.fulfilled, (state) => {
        state.isLoading = false;
        // Можливо, ви хочете зробити щось після успішної зміни паролю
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

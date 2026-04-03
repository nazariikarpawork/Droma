import { API_URL } from "@/redux/api";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { RootState } from "../store";

const API_BASE = API_URL;

export interface AudioCollection {
  id: string;
  title: string;
  description: string;
  published: boolean;
  trackCount: number;
  playableTrackCount: number;
  totalDurationSeconds: number;
  createdAt: string;
  updatedAt: string;
}

interface AudioCollectionState {
  collections: AudioCollection[];
  collectionCount: number;
  activeCollection: any | null;
  isLoading: boolean;
  isDetailsLoading: boolean;
  isError: boolean;
  errorMessage: string;
}

const initialState: AudioCollectionState = {
  collections: [],
  collectionCount: 0,
  activeCollection: null,
  isLoading: false,
  isDetailsLoading: false,
  isError: false,
  errorMessage: "",
};

const authHeaders = (token: string, json = false) => ({
  Authorization: `Bearer ${token}`,
  ...(json ? { "Content-Type": "application/json" } : {}),
});

/** Surfaces the API's own message so 409 "title already exists" reaches the form. */
const readError = async (response: Response) => {
  try {
    const body = await response.json();
    return body?.message || body?.error || "Request failed";
  } catch {
    return "Request failed";
  }
};

export const fetchAudioCollections = createAsyncThunk(
  "audioCollections/fetchAll",
  async (_, { getState, rejectWithValue }) => {
    const token = (getState() as RootState).user.userInfo?.token;
    if (!token) return rejectWithValue("Token not found");

    try {
      const response = await fetch(`${API_BASE}/audioCollections`, {
        method: "GET",
        headers: authHeaders(token),
      });
      if (!response.ok) return rejectWithValue(await readError(response));
      return await response.json();
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : "Unknown error");
    }
  },
);

export const fetchAudioCollectionById = createAsyncThunk(
  "audioCollections/fetchById",
  async (collectionId: string, { getState, rejectWithValue }) => {
    const token = (getState() as RootState).user.userInfo?.token;
    if (!token) return rejectWithValue("Token not found");

    try {
      const response = await fetch(`${API_BASE}/audioCollection/${collectionId}`, {
        method: "GET",
        headers: authHeaders(token),
      });
      if (!response.ok) return rejectWithValue(await readError(response));
      return await response.json();
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : "Unknown error");
    }
  },
);

export const createAudioCollection = createAsyncThunk(
  "audioCollections/create",
  async (
    payload: { title: string; description?: string; audio_ids: string[]; published?: boolean },
    { getState, rejectWithValue },
  ) => {
    const token = (getState() as RootState).user.userInfo?.token;
    if (!token) return rejectWithValue("Token not found");

    try {
      const response = await fetch(`${API_BASE}/audioCollections`, {
        method: "POST",
        headers: authHeaders(token, true),
        body: JSON.stringify(payload),
      });
      if (!response.ok) return rejectWithValue(await readError(response));
      return await response.json();
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : "Unknown error");
    }
  },
);

export const updateAudioCollection = createAsyncThunk(
  "audioCollections/update",
  async (
    payload: {
      collectionId: string;
      title?: string;
      description?: string;
      audio_ids?: string[];
      published?: boolean;
    },
    { getState, rejectWithValue },
  ) => {
    const token = (getState() as RootState).user.userInfo?.token;
    if (!token) return rejectWithValue("Token not found");

    const { collectionId, ...body } = payload;

    try {
      const response = await fetch(`${API_BASE}/audioCollection/${collectionId}`, {
        method: "PUT",
        headers: authHeaders(token, true),
        body: JSON.stringify(body),
      });
      if (!response.ok) return rejectWithValue(await readError(response));
      return await response.json();
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : "Unknown error");
    }
  },
);

export const deleteAudioCollection = createAsyncThunk(
  "audioCollections/delete",
  async (collectionId: string, { getState, rejectWithValue }) => {
    const token = (getState() as RootState).user.userInfo?.token;
    if (!token) return rejectWithValue("Token not found");

    try {
      const response = await fetch(`${API_BASE}/audioCollection/${collectionId}`, {
        method: "DELETE",
        headers: authHeaders(token),
      });
      if (!response.ok) return rejectWithValue(await readError(response));
      return collectionId;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : "Unknown error");
    }
  },
);

const audioCollectionSlice = createSlice({
  name: "audioCollections",
  initialState,
  reducers: {
    clearActiveCollection: (state) => {
      state.activeCollection = null;
    },
    clearCollectionError: (state) => {
      state.isError = false;
      state.errorMessage = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAudioCollections.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })
      .addCase(fetchAudioCollections.fulfilled, (state, action) => {
        state.isLoading = false;
        state.collections = action.payload.collections ?? [];
        state.collectionCount = action.payload.collectionCount ?? 0;
      })
      .addCase(fetchAudioCollections.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload as string;
      })

      .addCase(fetchAudioCollectionById.pending, (state) => {
        state.isDetailsLoading = true;
      })
      .addCase(fetchAudioCollectionById.fulfilled, (state, action) => {
        state.isDetailsLoading = false;
        state.activeCollection = action.payload;
      })
      .addCase(fetchAudioCollectionById.rejected, (state, action) => {
        state.isDetailsLoading = false;
        state.isError = true;
        state.errorMessage = action.payload as string;
      })

      .addCase(createAudioCollection.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })
      .addCase(createAudioCollection.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(createAudioCollection.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload as string;
      })

      .addCase(updateAudioCollection.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })
      .addCase(updateAudioCollection.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(updateAudioCollection.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload as string;
      })

      .addCase(deleteAudioCollection.fulfilled, (state, action) => {
        state.collections = state.collections.filter((item) => item.id !== action.payload);
        state.collectionCount = state.collections.length;
      })
      .addCase(deleteAudioCollection.rejected, (state, action) => {
        state.isError = true;
        state.errorMessage = action.payload as string;
      });
  },
});

export const { clearActiveCollection, clearCollectionError } = audioCollectionSlice.actions;

export default audioCollectionSlice.reducer;

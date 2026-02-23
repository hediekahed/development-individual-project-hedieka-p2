import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:3000";

export const fetchBuilds = createAsyncThunk(
  "build/fetchBuilds",
  async () => {
    const token = localStorage.getItem("access_token");
    const { data } = await axios.get(`${API_URL}/builds`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return data;
  }
);

export const createBuild = createAsyncThunk(
  "build/createBuild",
  async ({ name }) => {
    const token = localStorage.getItem("access_token");
    const { data } = await axios.post(
      `${API_URL}/builds`,
      { name },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return data;
  }
);

export const addComponent = createAsyncThunk(
  "build/addComponent",
  async ({ buildId, componentId }) => {
    const token = localStorage.getItem("access_token");
    const { data } = await axios.post(
      `${API_URL}/builds/${buildId}/components`,
      { componentId },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return data;
  }
);

export const aiRecommend = createAsyncThunk(
  "build/aiRecommend",
  async (prompt) => {
    const token = localStorage.getItem("access_token");
    const { data } = await axios.post(
      `${API_URL}/ai/recommend`,
      { prompt },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return data;
  }
);

const buildSlice = createSlice({
  name: "builds",
  initialState: {
    builds: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBuilds.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBuilds.fulfilled, (state, action) => {
        state.loading = false;
        state.builds = action.payload;
      })
      .addCase(fetchBuilds.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(createBuild.fulfilled, (state, action) => {
        state.builds.push(action.payload);
      })
      .addCase(addComponent.fulfilled, (state, action) => {
        state.builds = state.builds.map((build) =>
          build.id === action.payload.id ? action.payload : build
        );
      });
  },
});

export default buildSlice.reducer;

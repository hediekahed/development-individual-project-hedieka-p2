import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:3000";

export const fetchComponents = createAsyncThunk(
  "components/fetchComponents",
  async () => {
    const token = localStorage.getItem("access_token");
    const { data } = await axios.get(`${API_URL}/components`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return data;
  }
);

const componentSlice = createSlice({
  name: "components",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchComponents.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchComponents.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchComponents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default componentSlice.reducer;

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../api/axios";

const loadInitialUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
};

const initialState = {
  user: loadInitialUser(),
  token: localStorage.getItem("token"),
  status: "idle",
  error: null,
};

export const registerThunk = createAsyncThunk(
  "auth/register",
  async ({ email, password }) => {
    const res = await API.post("/auth/register", { email, password });
    return res.data;
  }
);

export const loginThunk = createAsyncThunk(
  "auth/login",
  async ({ email, password }) => {
    const res = await API.post("/auth/login", { email, password });
    return res.data;
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      localStorage.clear();
      state.user = null;
      state.token = null;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerThunk.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(registerThunk.fulfilled, (state, action) => {
        // backend typically returns user + token or user only; handle both
        state.status = "succeeded";
        state.error = null;

        if (action.payload?.token) {
          localStorage.setItem("token", action.payload.token);
          state.token = action.payload.token;
        }
        if (action.payload) {
          const userPayload = action.payload.user ?? action.payload;
          localStorage.setItem("user", JSON.stringify(userPayload));
          state.user = userPayload;
        }
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error?.message || "Registration failed";
      })
      .addCase(loginThunk.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.error = null;

        if (action.payload?.token) {
          localStorage.setItem("token", action.payload.token);
          state.token = action.payload.token;
        }
        const userPayload = action.payload.user ?? action.payload;
        localStorage.setItem("user", JSON.stringify(userPayload));
        state.user = userPayload;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error?.message || "Login failed";
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;


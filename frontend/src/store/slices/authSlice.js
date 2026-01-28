import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../services/Api";
import { Http } from "../../services/Http";

//Register Actions
export const registerUser = createAsyncThunk(
  "auth/register",
  async (
    { firstName, lastName, email, password, age },
    { rejectWithValue },
  ) => {
    try {
      const response = await Api.register(
        firstName,
        lastName,
        email,
        password,
        age,
      );

      return response.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.error || "Registration failed",
      );
    }
  },
);

//Login Actions
export const loginUser = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await Api.login(email, password);

      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || "Login Failed");
    }
  },
);

//Register Reducers
const authSlice = createSlice({
  name: "auth",
  initialState: {
    loading: false,
    isLoggedIn: !!localStorage.getItem("token"),
    token: localStorage.getItem("token") || null,
    user: null,
    successMessage: "",
    error: "",
  },
  reducers: {
    clearAuthState: (state) => {
      state.loading = false;
      state.successMessage = "";
      state.error = "";
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.token = null;
      state.user = null;
      state.successMessage = "";
      state.error = "";
      localStorage.removeItem("token");
      if (Http && Http.defaults && Http.defaults.headers) {
        delete Http.defaults.headers.Authorization;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      //Register Lifecycle
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
        state.successMessage = "You have registered successfully!";
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //Login LifeCycle
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;

        const token = action.payload?.token ?? action.payload;
        const user = action.payload?.user ?? null;

        if (token) {
          state.isLoggedIn = true;
          state.token = token;
          state.user = user;
          localStorage.setItem("token", token);
          // set default header for future requests
          if (Http && Http.defaults && Http.defaults.headers) {
            Http.defaults.headers.Authorization = `Bearer ${token}`;
          }
        } else {
          // If payload doesn't have token but API returns success, keep fallback
          state.error = "Login succeeded but no token received";
        }
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearAuthState, logout } = authSlice.actions;
export default authSlice.reducer;

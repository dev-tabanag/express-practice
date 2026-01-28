import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./store/slices/authSlice";

//Store
const Store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

export default Store;
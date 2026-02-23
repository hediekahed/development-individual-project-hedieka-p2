import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import buildReducer from "./slices/buildSlice";
import componentReducer from "./slices/componentSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    builds: buildReducer,
    components: componentReducer,
  },
});

export default store;

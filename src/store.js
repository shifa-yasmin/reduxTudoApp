

import { configureStore } from "@reduxjs/toolkit";
import tudoReducer from "./tudoSlice";

export const store = configureStore({
  reducer: {
    tudo: tudoReducer,
  },
});
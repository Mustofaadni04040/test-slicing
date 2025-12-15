import { combineReducers } from "@reduxjs/toolkit";
import blogSlice from "./blogs/blogSlice";
import analyticsSlice from "./analytics/analyticsSlice";

export const rootReducer = combineReducers({
  blog: blogSlice,
  analytics: analyticsSlice,
});

export type RootState = ReturnType<typeof rootReducer>;

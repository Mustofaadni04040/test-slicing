import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

type AnalyticsState = {
  timeline: any[];
};

const initialState: AnalyticsState = {
  timeline: [],
};

const analyticsSlice = createSlice({
  name: "analytics",
  initialState,
  reducers: {
    setTimeline(state, action: PayloadAction<any[]>) {
      state.timeline = action.payload;
    },
  },
});

export const { setTimeline } = analyticsSlice.actions;
export default analyticsSlice.reducer;

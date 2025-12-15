import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

type BlogState = {
  items: any[];
  total: number;
  page: number;
  tags?: string[];
};

const initialState: BlogState = {
  items: [],
  total: 0,
  page: 1,
  tags: [],
};

const blogSlice = createSlice({
  name: "blog",
  initialState,
  reducers: {
    setBlogs(
      state,
      action: PayloadAction<{
        items: any[];
        total: number;
        page: number;
      }>
    ) {
      state.items = action.payload.items;
      state.total = action.payload.total;
      state.page = action.payload.page;
    },
    setTags(state, action: PayloadAction<string[]>) {
      state.tags = action.payload;
    },
  },
});

export const { setBlogs, setTags } = blogSlice.actions;
export default blogSlice.reducer;

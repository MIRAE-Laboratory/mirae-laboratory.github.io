// https://redux-toolkit.js.org/usage/usage-guide#simplifying-slices-with-createslice
import { createSlice } from "@reduxjs/toolkit";
import { detectLanguage } from "../i18n";

const initialState = {
  mode: "light",
  // 화면 언어: "ko" 또는 "en" (정하는 방식은 src/i18n.js)
  lang: detectLanguage(),
};

export const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setMode: (state, action) => {
      state.mode = action.payload;
    },
    setLang: (state, action) => {
      state.lang = action.payload;
    },
  },
});

export const selectMode = (state) => state.app.mode;
export const selectLang = (state) => state.app.lang;
export const { setMode, setLang } = appSlice.actions;

export default appSlice.reducer;

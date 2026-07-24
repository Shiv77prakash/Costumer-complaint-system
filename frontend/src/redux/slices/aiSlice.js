import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  summary: "",
  risk: "",
  rootCause: "",
  capa: "",
};

const aiSlice = createSlice({
  name: "ai",
  initialState,
  reducers: {
    setAIResult: (state, action) => {
      state.summary = action.payload.summary;
      state.risk = action.payload.risk;
      state.rootCause = action.payload.rootCause;
      state.capa = action.payload.capa;
    },

    clearAIResult: (state) => {
      state.summary = "";
      state.risk = "";
      state.rootCause = "";
      state.capa = "";
    },
  },
});

export const { setAIResult, clearAIResult } = aiSlice.actions;

export default aiSlice.reducer;
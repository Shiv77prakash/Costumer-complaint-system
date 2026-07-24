import { configureStore } from "@reduxjs/toolkit";

import aiReducer from "./slices/aiSlice";
import complaintReducer from "./slices/complaintSlice";

const store = configureStore({
  reducer: {
    ai: aiReducer,
    complaint: complaintReducer,
  },
});

export default store;
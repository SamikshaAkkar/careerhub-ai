import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  savedJobs: [],
};

const savedJobsSlice = createSlice({
  name: "savedJobs",

  initialState,

  reducers: {

    saveJob: (state, action) => {
      const jobExists = state.savedJobs.some(
        (job) => job.id === action.payload.id
      );

      if (!jobExists) {
        state.savedJobs.push(action.payload);
      }
    },

    removeJob: (state, action) => {
      state.savedJobs = state.savedJobs.filter(
        (job) => job.id !== action.payload
      );
    },

  },
});

export const {
  saveJob,
  removeJob,
} = savedJobsSlice.actions;

export default savedJobsSlice.reducer;
import { configureStore } from "@reduxjs/toolkit";

import userReducer from "../features/user/userSlice";
import savedJobsReducer from "../features/savedJobs/savedJobsSlice";
import themeReducer from "../features/theme/themeSlice";

const store = configureStore({
  reducer: {
    user: userReducer,
    savedJobs: savedJobsReducer,
    theme: themeReducer,
  },
});

export default store;
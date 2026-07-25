import { createContext, useState } from "react";

const SavedJobsContext = createContext();

export function SavedJobsProvider({ children }) {

  const [savedJobs, setSavedJobs] = useState([]);

  const saveJob = (job) => {

    setSavedJobs((previousJobs) => [
      ...previousJobs,
      job
    ]);

  };

  const removeJob = (jobId) => {

    setSavedJobs((previousJobs) =>
      previousJobs.filter(
        (job) => job.id !== jobId
      )
    );

  };

  return (
    <SavedJobsContext.Provider
      value={{
        savedJobs,
        saveJob,
        removeJob
      }}
    >
      {children}
    </SavedJobsContext.Provider>
  );
}

export default SavedJobsContext;
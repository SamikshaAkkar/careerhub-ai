import { useContext } from "react";
import SavedJobsContext from "../context/SavedJobsContext";

function SavedJobs() {

  const {
    savedJobs,
    removeJob
  } = useContext(SavedJobsContext);

  return (
    <div>

      <h1>Saved Jobs ❤️</h1>

      {savedJobs.length === 0 ? (

        <p>No saved jobs yet.</p>

      ) : (

        savedJobs.map((job) => (

          <div key={job.id}>

            <h2>{job.title}</h2>

            <p>{job.company}</p>

            <p>{job.location}</p>

            <p>{job.salary}</p>

            <button
              onClick={() =>
                removeJob(job.id)
              }
            >
              Remove
            </button>

          </div>

        ))

      )}

    </div>
  );
}

export default SavedJobs;
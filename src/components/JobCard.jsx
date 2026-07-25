import { useContext } from "react";
import SavedJobsContext from "../context/SavedJobsContext";

function JobCard({
    title,
    company,
    location,
    salary,
}){
    const {
    saveJob,
    savedJobs
  } = useContext(SavedJobsContext);

  const isSaved = savedJobs.some(
    (job) => job.id === id
  );
    return(
        <div>
            <h2>{title}</h2>
            <p>{company}</p>
            <p>{location}</p>
            <p>{salary}</p>
            <button
        onClick={() =>
          saveJob({
            id,
            title,
            company,
            location,
            salary
          })
        }
      >
        {isSaved
          ? "❤️ Saved"
          : "🤍 Save Job"}
      </button>

        </div>
    );
}

export default JobCard;
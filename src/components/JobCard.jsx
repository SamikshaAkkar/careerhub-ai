import React from "react";
import { useNavigate } from "react-router-dom";

function JobCard({
  id,
  title,
  company,
  location,
  salary,
}) {

  const navigate = useNavigate();

  return (
    <div
      style={{
        border: "1px solid #888",
        borderRadius: "10px",
        padding: "20px",
        width: "280px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >

      <h2>{title}</h2>

      <p>
        <strong>Company:</strong>{" "}
        {company}
      </p>

      <p>
        <strong>Location:</strong>{" "}
        {location}
      </p>

      <p>
        <strong>Salary:</strong>{" "}
        {salary}
      </p>

      <button
        onClick={() =>
          navigate(`/jobs/${id}`, {
            state: {
              id,
              title,
              company,
              location,
              salary,
            },
          })
        }
      >
        View Details
      </button>

    </div>
  );
}

export default React.memo(JobCard);





































{/*import { useContext } from "react";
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
*/}
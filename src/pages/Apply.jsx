import { useLocation, useNavigate } from "react-router-dom";

function Apply() {
  const location = useLocation();
  const navigate = useNavigate();

  const job = location.state;

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "40px auto",
        padding: "30px",
        border: "1px solid gray",
        borderRadius: "10px",
      }}
    >
      <h1>Job Application</h1>

      {job ? (
        <>
          <h2>Applying For:</h2>

          <h3>{job.title}</h3>

          <p>
            <strong>Company:</strong> {job.company}
          </p>

          <p>
            <strong>Salary:</strong> {job.salary}
          </p>

          <p>
            <strong>Location:</strong> {job.location}
          </p>

          <button
            onClick={() => {
              alert("Application Submitted Successfully!");
            }}
          >
            Submit Application
          </button>
        </>
      ) : (
        <>
          <p>No job selected.</p>

          <button
            onClick={() => navigate("/jobs")}
          >
            Go to Jobs
          </button>
        </>
      )}

      <br />
      <br />

      <button
        onClick={() => navigate(-1)}
      >
        Back
      </button>
    </div>
  );
}

export default Apply;














/*import ApplicationForm from "../components/ApplicationForm";


function Apply(){
    return (
        <div>
            <ApplicationForm/>
        </div>
        
    );
}
export default Apply;*/
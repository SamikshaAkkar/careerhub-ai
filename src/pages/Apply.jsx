import { useLocation, useNavigate } from "react-router-dom";

function Apply() {
  const location = useLocation();

  const navigate = useNavigate();

  const job = location.state;

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "40px auto",
        padding: "30px",
        textAlign: "center",
        border: "1px solid gray",
        borderRadius: "15px",
      }}
    >
      <h1>Job Application</h1>

      {job ? (
        <>
          <h2>Applying For:</h2>

          <h1>{job.title}</h1>

          <p>
            <strong>Company:</strong> {job.company}
          </p>

          <p>
            <strong>Salary:</strong> {job.salary}
          </p>

          <p>
            <strong>Location:</strong> {job.location}
          </p>
        </>
      ) : (
        <p>No job selected.</p>
      )}

      <button
        onClick={() => navigate(-1)}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
        }}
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
import { useNavigate, useParams } from "react-router-dom";

function JobDetails() {
  const navigate = useNavigate();

  const { id } = useParams();

  const jobs = [
    {
      id: 1,
      title: "React Developer",
      company: "Google",
      salary: "₹12 LPA",
      location: "Bangalore",
      experience: "2+ Years",
      description:
        "We are looking for a React Developer to build modern and responsive web applications.",
      skills: ["React", "JavaScript", "HTML", "CSS"],
    },
    {
      id: 2,
      title: "Java Developer",
      company: "Infosys",
      salary: "₹10 LPA",
      location: "Pune",
      experience: "Fresher",
      description:
        "Looking for a Java Developer to develop and maintain enterprise applications.",
      skills: ["Java", "Spring Boot", "MySQL"],
    },
    {
      id: 3,
      title: "Frontend Developer",
      company: "Accenture",
      salary: "₹8 LPA",
      location: "Hyderabad",
      experience: "1+ Years",
      description:
        "Join our frontend team and help us create beautiful and user-friendly web applications.",
      skills: ["HTML", "CSS", "JavaScript", "React"],
    },
  ];

  const job = jobs.find(
    (job) => job.id === Number(id)
  );

  if (!job) {
    return (
      <div style={{ padding: "30px", textAlign: "center" }}>
        <h1>Job Not Found</h1>

        <button onClick={() => navigate(-1)}>
          Back
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "40px auto",
        padding: "30px",
        border: "1px solid gray",
        borderRadius: "15px",
      }}
    >
      <h1>{job.title}</h1>

      <h2>{job.company}</h2>

      <p>
        <strong>Salary:</strong> {job.salary}
      </p>

      <p>
        <strong>Location:</strong> {job.location}
      </p>

      <p>
        <strong>Experience:</strong> {job.experience}
      </p>

      <h3>Description</h3>

      <p>{job.description}</p>

      <h3>Skills Required</h3>

      <ul>
        {job.skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        style={{
          padding: "10px 20px",
          marginRight: "15px",
          cursor: "pointer",
        }}
      >
        Back
      </button>

      {/* Apply Button */}
      <button
        onClick={() =>
          navigate("/apply", {
            state: job,
          })
        }
        style={{
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Apply Now
      </button>
    </div>
  );
}

export default JobDetails;
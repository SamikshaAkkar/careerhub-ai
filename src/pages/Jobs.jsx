import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Jobs() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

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

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "30px" }}>
      <h1 style={{ textAlign: "center" }}>Available Jobs</h1>

      {/* Search */}
      <div style={{ textAlign: "center", margin: "30px" }}>
        <input
          type="text"
          placeholder="Search Jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "300px",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid gray",
          }}
        />
      </div>

      {/* Job Cards */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap",
        }}
      >
        {filteredJobs.length === 0 ? (
          <p>No jobs found.</p>
        ) : (
          filteredJobs.map((job) => (
            <div
              key={job.id}
              style={{
                width: "280px",
                padding: "25px",
                border: "1px solid gray",
                borderRadius: "12px",
                textAlign: "center",
                boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
              }}
            >
              <h2>{job.title}</h2>

              <p>
                <strong>Company:</strong> {job.company}
              </p>

              <p>
                <strong>Salary:</strong> {job.salary}
              </p>

              <p>
                <strong>Location:</strong> {job.location}
              </p>

              {/* View Details Button */}
              <button
                onClick={() => navigate(`/jobs/${job.id}`)}
                style={{
                  padding: "10px 20px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  marginTop: "10px",
                }}
              >
                View Details
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Jobs;
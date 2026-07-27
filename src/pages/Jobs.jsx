import {
  useRef,
  useCallback,
  useEffect,
  useState,
} from "react";

import JobCard from "../components/JobCard";

function Jobs() {

  // Stores what the user types in the search box
  const [search, setSearch] = useState("");

  // Creates a reference to the search input
  const searchRef = useRef(null);

  // Automatically focus the search box
  // when the Jobs page opens
  useEffect(() => {
    if (searchRef.current) {
      searchRef.current.focus();
    }
  }, []);

  // Search function
  // useCallback remembers this function
  const handleSearch = useCallback((event) => {
    setSearch(event.target.value);
  }, []);


  // Our job data
  const jobs = [
    {
      id: 1,
      title: "React Developer",
      company: "TCS",
      location: "Pune",
      salary: "6 LPA",
    },
    {
      id: 2,
      title: "Java Developer",
      company: "Infosys",
      location: "Bangalore",
      salary: "7 LPA",
    },
    {
      id: 3,
      title: "Frontend Developer",
      company: "Accenture",
      location: "Hyderabad",
      salary: "8 LPA",
    },
  ];


  // Filter jobs based on search
  const filteredJobs = jobs.filter((job) =>
    job.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );


  return (
    <div style={{ padding: "30px" }}>

      {/* Page Heading */}

      <h1>Available Jobs</h1>


      {/* Search Bar */}

      <div style={{ marginTop: "20px" }}>

        <input
          ref={searchRef}
          type="text"
          placeholder="Search Jobs..."
          value={search}
          onChange={handleSearch}
          style={{
            width: "300px",
            padding: "12px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "1px solid gray",
          }}
        />

      </div>


      {/* Search Result */}

      <p>
        You searched for:{" "}
        <strong>{search}</strong>
      </p>


      {/* Job Cards */}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          marginTop: "30px",
        }}
      >

        {filteredJobs.length === 0 ? (

          <p>
            No jobs found.
          </p>

        ) : (

          filteredJobs.map((job) => (

            <JobCard
              key={job.id}
              id={job.id}
              title={job.title}
              company={job.company}
              location={job.location}
              salary={job.salary}
            />

          ))

        )}

      </div>

    </div>
  );
}

export default Jobs;











































































{/*import { useNavigate } from "react-router-dom";
import useFetch from "../hooks/useFetch";


function Jobs() {
  const navigate = useNavigate();

  const {
    data: jobs,
    loading,
    error,
  } = useFetch(
    "https://jsonplaceholder.typicode.com/posts"
  );

  if (loading) {
    return <h2>Loading Jobs...</h2>;
  }

  if (error) {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div>
      <h1>Available Jobs</h1>

      {jobs.map((job) => (
        <div
          key={job.id}
          style={{
            border: "1px solid gray",
            padding: "20px",
            margin: "20px auto",
            maxWidth: "600px",
            borderRadius: "10px",
          }}
        >
          <h2>
            {job.id === 1
              ? "React Developer"
              : job.id === 2
              ? "Java Developer"
              : `Developer Job ${job.id}`}
          </h2>

          <p>
            <strong>Company:</strong> Google
          </p>

          <p>
            <strong>Salary:</strong> $12 LPA
          </p>

          <p>
            <strong>Location:</strong> Pune
          </p>

          <button
            onClick={() => navigate(`/jobs/${job.id}`)}
          >
            View Details
          </button>
        </div>
      ))}
    </div>
  );
}

export default Jobs;
*/}















{/*import { useState } from "react";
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

      * Search *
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

      * Job Cards *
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

              * View Details Button *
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

export default Jobs;*/}
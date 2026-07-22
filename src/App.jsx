import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from "./components/Navbar"
import Hero from './components/Hero'
import Footer from './components/Footer'
import Profile from './components/Profile'
import Button from './components/Button'
import Student from './components/Student'
import JobCard from './components/JobCard'
import EmployeeCard from './components/EmployeeCard'
import ApplicationForm from './components/ApplicationForm'


function App() {
  const [count, setCount] = useState(0);
  function increase(){
    setCount(count + 1);
  }

  function Reset(){
    setCount(0);
  }

  const today = new Date().toLocaleDateString();

  {/*search bar*/}
  const [search, setSearch] = useState("");

  {/*toggle mode*/}
  const [theme, setTheme] = useState("Dark");
  const toggleTheme = () => {
    setTheme(theme === "Light" ? "Dark" : "Light");
  }
  
  {/*jobcard using map */}
  const jobs = [
    {
      id: 1,
      title: "React Developer",
      company:"TCS",
      location:"Pune",
      salary:"6 LPA",
    },
    {
      id: 2,
      title: "Java Developer",
      company:"Infosys",
      location:"Pune",
      salary:"7 LPA",
    }
  ];

  {/*use effect: loading pg*/}
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    },2000);

    {/*return () => clearTimeout(timer);*/}
  },[]);

  if (loading) {
    return (
      <div>
        <h1>CareerHub AI 🚀</h1>
        <h2>Loading Jobs...</h2>
      </div>
    );
  }



  return (
    <>
    <div
      style={{
        backgroundColor: theme === "Light" ? "#f5f5f5" : "#1e1e1e",
        color: theme === "Light" ? "#222" : "#fff",
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      {/* Navbar */}
      <Navbar />

      {/* Header */}
      <div style={{ textAlign: "center", margin: "30px 0" }}>
        <h1>CareerHub AI 🚀</h1>
        <p>My First React App using React + Vite</p>

        <h3>Today's Date</h3>
        <p>{today}</p>
      </div>

      {/* Hero */}
      <Hero />

      {/* Job Section */}
      <section style={{ marginTop: "50px" }}>
        <h1 style={{ textAlign: "center" }}>Available Jobs</h1>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "25px",
            flexWrap: "wrap",
            marginTop: "30px",
          }}
        >

          {/*job filtering*/}
          {jobs.filter((job) =>
  job.title.toLowerCase().includes(search.toLowerCase())
).length === 0 ? (
  <p style={{ textAlign: "center" }}>No jobs found.</p>
) : (
  jobs
    .filter((job) =>
      job.title.toLowerCase().includes(search.toLowerCase())
    )
    .map((job) =>(
            <JobCard
              key={job.id}
              title={job.title}
              company={job.company}
              location={job.location}
              salary={job.salary}
            
            />
          ))
          )}
        </div>
      </section>

      {/* Profile Section */}
      <section style={{ marginTop: "60px" }}>
        <Profile />
      </section>

      {/* Student */}
      <section style={{ marginTop: "40px" }}>
        <Student
          name="Samiksha"
          branch="Computer Engineering"
          cgpa="8.6"
        />
      </section>

      {/* Employee */}
      <section style={{ marginTop: "40px" }}>
        <EmployeeCard
          name="ABC"
          company="Accenture"
          skill={["Java", "React", "SQL"]}
          experience="Fresher"
          salary="7 LPA"
        />
      </section>

      {/* Search */}
      <section
        style={{
          textAlign: "center",
          marginTop: "60px",
        }}
      >
        <h2>Search Jobs</h2>

        <input
          type="text"
          placeholder="Search Jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "350px",
            padding: "12px",
            fontSize: "16px",
            borderRadius: "8px",
          }}
        />

        <p style={{ marginTop: "15px" }}>
          <strong>You searched:</strong> {search}
        </p>
      </section>

      {/* Theme Switch */}
      <section
        style={{
          textAlign: "center",
          marginTop: "50px",
        }}
      >
        <h2>Current Theme</h2>

        <h3>{theme}</h3>

        <button
          onClick={toggleTheme}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Switch Theme
        </button>
      </section>

      {/* Counter */}
      <section
        style={{
          textAlign: "center",
          marginTop: "50px",
        }}
      >
        <h2>Counter Example</h2>

        <h1>{count}</h1>

        <button
          onClick={increase}
          style={{
            padding: "10px 20px",
            marginRight: "15px",
          }}
        >
          Increase
        </button>

        <button
          onClick={Reset}
          style={{
            padding: "10px 20px",
          }}
        >
          Reset
        </button>
      </section>

      {/* Button Component */}
      <section
        style={{
          textAlign: "center",
          marginTop: "50px",
        }}
      >
        <Button />
      </section>

      {/* Application form */}
       <section style={{marginTop: "60px"}}>
        <ApplicationForm />
       </section>


      {/* Footer */}
      <section style={{ marginTop: "60px" }}>
        <Footer />
      </section>
    </div>

    </>
  );
}

export default App;
import Hero from "../components/Hero";
import Profile from "../components/Profile";
import Student from "../components/Student";
import EmployeeCard from "../components/EmployeeCard";


function Home() {
    return (
        
        <div>
            {/* Header */}
      <div style={{ textAlign: "center", margin: "30px 0" }}>
        <h1>CareerHub AI 🚀</h1>
        <p>My First React App using React + Vite</p>

        <h3>Today's Date</h3>
        <p>{new Date().toLocaleDateString()}</p>
      </div>

      {/* Hero */}
      <Hero />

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

      


      </div>
    );
}

export default Home;
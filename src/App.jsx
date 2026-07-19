import { useState } from 'react'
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

function App() {
  const [count, setCount] = useState(0)
  const today = new Date().toLocaleDateString();

  return (
    <>
      
    <div>
      <h1>CareerHub AI 🚀</h1>
      <p>My first React app using Vite!</p>

      <h2>Today's Date</h2>

      <p>{today}</p>
    </div>
  
     <Navbar />
     <Hero />
     <Footer />
     <Profile />
     <Button />

    <Student
       name="Samiksha"
       branch="Computer Engineering"
       cgpa = "8.6"
    />

    <JobCard
      title="Frontend Developer"
      company="TCS"
      location="Pune"
      salary="6 LPA"
    />

    <JobCard
       title="Java Developer"
       company="Infosys"
       location="Bangalore"
       salary="7 LPA"
    />

    <EmployeeCard 
      name="abc"
      company="accenture"
      skill={["Java","React","SQL"]}
      experience="Fresher"
      salary="7 LPA"

    />

     
    </>
  )
}

export default App

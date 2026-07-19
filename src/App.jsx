import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from "./components/Navbar"
import Hero from './components/Hero'
import Footer from './components/Footer'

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


    </>
  )
}

export default App

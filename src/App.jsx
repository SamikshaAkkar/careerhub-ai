import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import Companies from "./pages/Companies";
import Apply from "./pages/Apply";
import About from "./pages/About";
import Contact from "./pages/Contact";
import JobDetails from "./pages/JobDetails";
import { useState, useEffect, useContext } from "react";
import ThemeContext from "./context/ThemeContext";
import SavedJobs from "./pages/SavedJobs";


function App() {
  const { theme } = useContext(ThemeContext);
  return (
    <BrowserRouter>
      <div
        style={{
           backgroundColor:
      theme === "light"
        ? "#f5f5f5"
        : "#1e1e1e",

    color:
      theme === "light"
        ? "#222"
        : "#fff",

    minHeight: "100vh",

    padding: "30px",
        }}
      >
        {/* Navbar */}
        <Navbar />

        {/* Pages */}
        <Routes>
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/jobs"
            element={<Jobs />}
          />

          {/* Dynamic Job Details Route */}
        <Route
          path="/jobs/:id"
          element={<JobDetails />}
        />

        <Route
  path="/saved-jobs"
  element={<SavedJobs />}
/>

          <Route
            path="/companies"
            element={<Companies />}
          />

          <Route
            path="/apply"
            element={<Apply />}
          />

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/contact"
            element={<Contact />}
          />
        </Routes>

        {/* Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
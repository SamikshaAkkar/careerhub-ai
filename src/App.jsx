import { useSelector } from "react-redux";
import { Routes, Route } from "react-router-dom";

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
import SavedJobs from "./pages/SavedJobs";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Posts from "./pages/Posts";

function App() {

  // Get current user from Redux
  const user = useSelector(
    (state) => state.user
  );

  // Get current theme from Redux
  const theme = useSelector(
    (state) => state.theme.theme
  );

  return (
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
      }}
    >

      {/* Navbar */}
      <Navbar />


      {/* Welcome Message */}

      <div
        style={{
          textAlign: "center",
          padding: "20px",
        }}
      >

        {user.isLoggedIn ? (
          <h2>
            Welcome {user.name} 👋
          </h2>
        ) : (
          <h2>
            Please Login
          </h2>
        )}

      </div>


      {/* All Application Pages */}

      <Routes>

        {/* Home */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* Jobs */}
        <Route
          path="/jobs"
          element={<Jobs />}
        />

        {/* Job Details */}
        <Route
          path="/jobs/:id"
          element={<JobDetails />}
        />

        {/* Saved Jobs */}
        <Route
          path="/saved-jobs"
          element={<SavedJobs />}
        />

        <Route
            path="/posts"
            element={<Posts />}
          />

        {/* Companies */}
        <Route
          path="/companies"
          element={<Companies />}
        />

        <Route
    path="/login"
    element={<Login />}
  />

  <Route
    path="/signup"
    element={<Signup />}
  />

  <Route
    path="/dashboard"
    element={
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    }
  />

        {/* Apply */}
        <Route
          path="/apply"
          element={<Apply />}
        />

        {/* About */}
        <Route
          path="/about"
          element={<About />}
        />

        {/* Contact */}
        <Route
          path="/contact"
          element={<Contact />}
        />

        
      </Routes>


      {/* Footer */}

      <Footer />

    </div>
  );
}

export default App;







































{/*import { Routes, Route } from "react-router-dom";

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
import { useContext } from "react";
import ThemeContext from "./context/ThemeContext";
import SavedJobs from "./pages/SavedJobs";



function App() {
  const { theme } = useContext(ThemeContext);
  
  return (
    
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
        //  Navbar //
        <Navbar />

        // Pages //
        <Routes>
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/jobs"
            element={<Jobs />}
          />

          // Dynamic Job Details Route //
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


        // Footer //
        <Footer />
      </div>
    
  );
}

export default App;
*/}
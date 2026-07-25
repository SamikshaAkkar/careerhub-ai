import { NavLink } from "react-router-dom";
import { useContext } from "react";
import UserContext from "../context/UserContext";
import ThemeContext from "../context/ThemeContext";
import SavedJobsContext from "../context/SavedJobsContext";

function Navbar() {
    const { user } = useContext(UserContext);
    const {
        theme, toggleTheme
    } = useContext(ThemeContext);

    const {
    savedJobs
  } =  useContext(SavedJobsContext);

  return (
    <nav>
      <h2>CareerHub AI 🚀</h2>

      <p>Hello {user?.name}</p>

      <p>
        ❤️ Saved Jobs ({savedJobs.length})
      </p>

      <p>Current Theme: {theme}</p>
      <button onClick={toggleTheme}>
        {theme === "light"
        ?"🌙 Dark Mode"
        : "☀️ Light Mode"}
      </button>

      <NavLink to="/">Home</NavLink>{" | "}

      <NavLink to="/jobs">Jobs</NavLink>{" | "}

      <NavLink to="/companies">Companies</NavLink>{" | "}

      <NavLink to="/apply">Apply</NavLink>{" | "}

      <NavLink to="/about">About</NavLink>{" | "}

      <NavLink to="/contact">Contact</NavLink>
    </nav>
  );
}

export default Navbar;








/* import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "15px 30px",
        backgroundColor: "#222",
      }}
    >
      * Website Logo *
      <h2 style={{ color: "white", margin: 0 }}>
        CareerHub AI 🚀
      </h2>

      * Navigation Links *
      <div
        style={{
          display: "flex",
          gap: "20px",
        }}
      >
        <NavLink
          to="/"
          style={({ isActive }) => ({
            color: isActive ? "#00bfff" : "white",
            textDecoration: "none",
            fontWeight: isActive ? "bold" : "normal",
          })}
        >
          Home
        </NavLink>

        <NavLink
          to="/jobs"
          style={({ isActive }) => ({
            color: isActive ? "#00bfff" : "white",
            textDecoration: "none",
            fontWeight: isActive ? "bold" : "normal",
          })}
        >
          Jobs
        </NavLink>

        <NavLink
          to="/companies"
          style={({ isActive }) => ({
            color: isActive ? "#00bfff" : "white",
            textDecoration: "none",
            fontWeight: isActive ? "bold" : "normal",
          })}
        >
          Companies
        </NavLink>

        <NavLink
          to="/apply"
          style={({ isActive }) => ({
            color: isActive ? "#00bfff" : "white",
            textDecoration: "none",
            fontWeight: isActive ? "bold" : "normal",
          })}
        >
          Apply
        </NavLink>

        <NavLink
          to="/about"
          style={({ isActive }) => ({
            color: isActive ? "#00bfff" : "white",
            textDecoration: "none",
            fontWeight: isActive ? "bold" : "normal",
          })}
        >
          About
        </NavLink>

        <NavLink
          to="/contact"
          style={({ isActive }) => ({
            color: isActive ? "#00bfff" : "white",
            textDecoration: "none",
            fontWeight: isActive ? "bold" : "normal",
          })}
        >
          Contact
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar; */
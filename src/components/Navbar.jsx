import { NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import { logout } from "../features/user/userSlice";
import { toggleTheme } from "../features/theme/themeSlice";

function Navbar() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Get user information from Redux
  const user = useSelector(
    (state) => state.user
  );

  // Get saved jobs from Redux
  const savedJobs = useSelector(
    (state) => state.savedJobs.savedJobs
  );

  // Get theme from Redux
  const theme = useSelector(
    (state) => state.theme.theme
  );


  // Logout function
  const handleLogout = () => {

    // Remove user from Redux
    dispatch(logout());

    // Navigate to Home page
    navigate("/");

  };


  return (

    <nav
      style={{
        textAlign: "center",
        padding: "20px",
      }}
    >

      {/* Website Name */}

      <h2>
        CareerHub AI 🚀
      </h2>


      {/* User Information */}

      {user.isLoggedIn ? (

        <div>

          <p>
            Hello {user.name} 👋
          </p>

          <p>
            Role: {user.role}
          </p>


          {/* Logout Button */}

          <button
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      ) : (

        <div>

          <p>
            You are not logged in
          </p>


          {/* Login Button */}

          <button
            onClick={() =>
              navigate("/login")
            }
          >
            Login
          </button>

        </div>

      )}


      {/* Saved Jobs */}

      <p>

        <NavLink to="/saved-jobs">

          ❤️ Saved Jobs ({savedJobs.length})

        </NavLink>

      </p>


      {/* Theme */}

      <p>
        Current Theme: {theme}
      </p>


      <button
        onClick={() =>
          dispatch(toggleTheme())
        }
      >

        {theme === "light"
          ? "🌙 Dark Mode"
          : "☀️ Light Mode"}

      </button>


      {/* Navigation Links */}

      <div
        style={{
          marginTop: "15px",
        }}
      >

        <NavLink to="/">
          Home
        </NavLink>

        {" | "}

        <NavLink to="/jobs">
          Jobs
        </NavLink>

        {" | "}

        <NavLink to="/companies">
          Companies
        </NavLink>

        {" | "}

        <NavLink to="/saved-jobs">
          Saved Jobs
        </NavLink>

         {" | "}

         <NavLink to="/posts">
            Posts
          </NavLink>
          {" | "}

        <NavLink to="/login">
             Login
         </NavLink>

          {" | "}

          <NavLink to="/signup">
             Signup
           </NavLink>

             {" | "}

           <NavLink to="/dashboard">
              Dashboard
             </NavLink>

              {" | "}

        <NavLink to="/about">
          About
        </NavLink>

        {" | "}

        <NavLink to="/contact">
          Contact
        </NavLink>

      </div>

    </nav>

  );
}

export default Navbar;








 /*import { NavLink } from "react-router-dom";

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
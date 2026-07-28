import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { login } from "../features/user/userSlice";

function Login() {

  const dispatch = useDispatch();
  const navigate = useNavigate();


  const handleLogin = (role) => {

    let userData;


    if (role === "student") {

      userData = {
        name: "Samiksha",
        email: "samiksha@gmail.com",
        role: "Student",
      };

    }


    if (role === "recruiter") {

      userData = {
        name: "TCS Recruiter",
        email: "recruiter@tcs.com",
        role: "Recruiter",
      };

    }


    if (role === "admin") {

      userData = {
        name: "Admin",
        email: "admin@careerhub.com",
        role: "Admin",
      };

    }


    // Store user in Redux

    dispatch(login(userData));


    // Go back to Home page

    navigate("/");

  };


  return (

    <div
      style={{
        textAlign: "center",
        padding: "50px",
      }}
    >

      <h1>CareerHub AI Login 🔐</h1>

      <p>
        Select your login type
      </p>


      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginTop: "30px",
        }}
      >

        <button
          onClick={() =>
            handleLogin("student")
          }
        >
          🎓 Student Login
        </button>


        <button
          onClick={() =>
            handleLogin("recruiter")
          }
        >
          💼 Recruiter Login
        </button>


        <button
          onClick={() =>
            handleLogin("admin")
          }
        >
          👨‍💼 Admin Login
        </button>

      </div>

    </div>

  );
}

export default Login;
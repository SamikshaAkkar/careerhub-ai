import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { saveToken } from "../services/authServices";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const handleLogin = (event) => {

    event.preventDefault();


    // Simple validation

    if (!email || !password) {

      alert("Please enter email and password");

      return;

    }


    // Create dummy token

    const dummyToken = "dummy-token-12345";


    // Save token

    saveToken(dummyToken);


    alert("Login Successful!");


    // Go to Dashboard

    navigate("/dashboard");

  };


  return (

    <div
      style={{
        maxWidth: "400px",
        margin: "50px auto",
        padding: "30px",
        textAlign: "center",
        border: "1px solid #ccc",
        borderRadius: "10px",
      }}
    >

      <h1>CareerHub AI</h1>

      <h2>Login</h2>


      <form onSubmit={handleLogin}>

        {/* Email */}

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(event) =>
            setEmail(event.target.value)
          }
          style={{
            width: "90%",
            padding: "10px",
            marginBottom: "15px",
          }}
        />


        {/* Password */}

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(event) =>
            setPassword(event.target.value)
          }
          style={{
            width: "90%",
            padding: "10px",
            marginBottom: "15px",
          }}
        />


        <br />


        <button type="submit">
          Login
        </button>

      </form>


      <p>
        Don't have an account?
      </p>


      <button
        onClick={() => navigate("/signup")}
      >
        Go to Signup
      </button>

    </div>

  );
}

export default Login;































{/*import { useDispatch } from "react-redux";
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

export default Login;*/}
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const handleSignup = (event) => {

    event.preventDefault();

    alert("Signup UI submitted!");

    // Go to Login page

    navigate("/login");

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

      <h2>Create Account</h2>


      <form onSubmit={handleSignup}>

        {/* Name */}

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(event) =>
            setName(event.target.value)
          }
          style={{
            width: "90%",
            padding: "10px",
            marginBottom: "15px",
          }}
        />


        {/* Email */}

        <input
          type="email"
          placeholder="Email"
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
          placeholder="Password"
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
          Create Account
        </button>

      </form>


      <p>
        Already have an account?
      </p>


      <button
        onClick={() => navigate("/login")}
      >
        Go to Login
      </button>

    </div>

  );
}

export default Signup;
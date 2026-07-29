import { useNavigate } from "react-router-dom";

import { removeToken } from "../services/authServices";

function Dashboard() {

  const navigate = useNavigate();


  const handleLogout = () => {

    // Remove token

    removeToken();


    // Go to Login page

    navigate("/login");

  };


  return (

    <div
      style={{
        textAlign: "center",
        padding: "50px",
      }}
    >

      <h1>
        Welcome to CareerHub AI 🚀
      </h1>


      <h2>
        Dashboard
      </h2>


      <p>
        You are successfully logged in.
      </p>


      <button
        onClick={handleLogout}
      >
        Logout
      </button>

    </div>

  );
}

export default Dashboard;
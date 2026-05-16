import React, { useState } from "react";
import "../style/form.scss";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useauth";
import { Navigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

   const { handleLogin, loading } = useAuth();


   const navigate = useNavigate();

  if (loading) {
    return <h1>Loading...</h1>;
  }

  function handleSubmit(e) {
    e.preventDefault();
    handleLogin(username, password).then((res) => {
      console.log(res);
      navigate('/')
    });
  }

  return (
    <main>
      <div className="form-container">
        <h1>Login</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            name="password"
            placeholder="enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login</button>
        </form>

        <p>
          Create Account{" "}
          <Link className="toggleform" to="/register">
            Register
          </Link>
        </p>
      </div>
    </main>
  );
}

export default Login;
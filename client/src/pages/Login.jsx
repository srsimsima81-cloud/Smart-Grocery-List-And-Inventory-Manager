import { useState } from "react";

import API from "../services/api";

import {
  useNavigate,
  Link
} from "react-router-dom";

function Login() {

  const navigate =
    useNavigate();

  const [email, setEmail] =
    useState("");

  const [password,
    setPassword] =
    useState("");

  const handleLogin =
    async (e) => {

      e.preventDefault();

      try {

        const res =
          await API.post(
            "/auth/login",
            {
              email,
              password
            }
          );

        localStorage.setItem(
          "token",
          res.data.token
        );

        navigate(
          "/dashboard"
        );

      } catch {

        alert(
          "Invalid Credentials"
        );

      }
    };

  return (

<div
className="auth-container"
>

<form
className="auth-form"
onSubmit={handleLogin}
>

<h2>Login</h2>

<input
  placeholder="Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

<input
  type="password"
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
/>

<button>
Login
</button>

<Link to="/register">
Create Account
</Link>

</form>

</div>

);
}

export default Login;
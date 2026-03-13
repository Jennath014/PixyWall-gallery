import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    setError("");

    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      navigate("/profile");
    } catch (err) {
      console.error(err);
      setError("Invalid email or password");
    }
  }

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2>Welcome Back 💗</h2>
        <p className="subtitle">Login to continue your PixyWall journey</p>

        {error && <p className="error-msg">{error}</p>}

        <form className="login-form" onSubmit={submit}>
          <input
            name="email"
            type="email"
            placeholder="Email"
            required
            className="input-field"
            onChange={handleChange}
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            required
            className="input-field"
            onChange={handleChange}
          />

          <button className="pink-btn login-btn">Login</button>
        </form>

        <p className="signup-text">
          Don’t have an account?{" "}
          <span className="signup-link" onClick={() => navigate("/register")}>
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
}

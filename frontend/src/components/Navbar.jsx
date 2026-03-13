import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

export default function Navbar({ onSearch }) {
  const token = localStorage.getItem("token");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  function submitSearch(e) {
    e.preventDefault();
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => onSearch(search), 100);
    } else {
      onSearch(search);
    }
  }

  function toggleDark() {
    document.body.classList.toggle("dark");
  }

  function logout() {
    localStorage.removeItem("token");
    navigate("/");
  }

  return (
    <nav>
      <Link to="/" className="logo">PixyWall</Link>

      <form className="nav-search" onSubmit={submitSearch}>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search wallpapers…" />
        <button>Search</button>
      </form>

      <button className="toggle-btn" onClick={toggleDark}>🌙</button>

      {token ? (
        <>
          <Link to="/upload">Upload</Link>
          <Link to="/profile">Profile</Link>
          <button className="pink-btn" onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Sign Up</Link>
        </>
      )}
    </nav>
  );
}

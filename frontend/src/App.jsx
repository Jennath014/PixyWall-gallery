import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Upload from "./pages/Upload";

export default function App() {
  const [searchText, setSearchText] = useState("");

  return (
    <>
      <Navbar onSearch={(text) => setSearchText(text)} />

      <Routes>
        <Route path="/" element={<Home searchText={searchText} />} />
        <Route path="/home" element={<Home searchText={searchText} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/upload" element={<Upload />} />
      </Routes>
    </>
  );
}

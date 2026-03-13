import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    bio: "",
    dob: "",
  });

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handlePic(e) {
    const img = e.target.files[0];
    setFile(img);
    setPreview(URL.createObjectURL(img));
  }

  async function submit(e) {
    e.preventDefault();

    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (file) fd.append("profile_pic", file);

    try {
      await API.post("/users/register", fd);
      navigate("/login");
    } catch (err) {
      console.error("Register error:", err);
      alert("Registration failed");
    }
  }

  return (
    <div className="register-wrapper">
      <div className="register-card">
        <h2>Create Account</h2>
        <p className="subtitle">Join PixyWall 🎀</p>

        <form className="register-form" onSubmit={submit}>
          
          <div className="profile-pic-container">
            {preview ? (
              <img src={preview} className="profile-preview" alt="Preview" />
            ) : (
              <div className="profile-placeholder">Preview</div>
            )}
          </div>

          <label className="upload-label">Upload Profile Picture</label>
          <input type="file" className="file-input" accept="image/*" onChange={handlePic} />

          <input name="name" placeholder="Full Name" className="input-field" onChange={handleChange} required />

          <input name="username" placeholder="Username" className="input-field" onChange={handleChange} required />

          <input name="email" type="email" placeholder="Email" className="input-field" onChange={handleChange} required />

          <input name="password" type="password" placeholder="Password" className="input-field" onChange={handleChange} required />

          <textarea name="bio" placeholder="Bio" className="textarea-field" onChange={handleChange}></textarea>

          <label className="dob-label">Date of Birth</label>
          <input name="dob" type="date" className="input-field" onChange={handleChange} />

          <button className="pink-btn register-btn">Register</button>
        </form>
      </div>
    </div>
  );
}

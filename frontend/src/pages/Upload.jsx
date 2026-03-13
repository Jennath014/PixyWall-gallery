import { useState, useEffect } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Upload() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [title, setTitle] = useState("");
  const [myUploads, setMyUploads] = useState([]);

  function handleFile(e) {
    const img = e.target.files[0];
    setFile(img);
    setPreview(URL.createObjectURL(img));
  }

  // Load user's uploaded images
  async function loadUploads() {
    const res = await API.get("/images/my");
    setMyUploads(res.data);
  }

  // Upload form submit
  async function submit(e) {
    e.preventDefault();

    const fd = new FormData();
    fd.append("image", file);
    fd.append("title", title);

    await API.post("/images/upload", fd, {
      headers: { Authorization: "Bearer " + localStorage.getItem("token") },
    });

    setFile(null);
    setPreview(null);
    setTitle("");

    loadUploads(); // Refresh uploaded images list
  }

  useEffect(() => {
    loadUploads();
  }, []);

  return (
    <div className="upload-wrapper">
      <div className="upload-card">
        <h2>Upload Wallpaper</h2>
        <p className="subtitle">Share your aesthetic ✨</p>

        {/* Preview Box */}
        <div className="upload-preview-box">
          {preview ? (
            <img src={preview} className="upload-preview" alt="preview" />
          ) : (
            <div className="upload-placeholder">Preview</div>
          )}
        </div>

        {/* Upload Form */}
        <form className="upload-form" onSubmit={submit}>
          <label className="upload-label">Choose Image File</label>
          <input type="file" accept="image/*" className="file-input" onChange={handleFile} required />

          <label className="upload-label">Title</label>
          <input
            placeholder="Enter wallpaper title"
            className="input-field"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <button className="pink-btn upload-btn">Upload</button>
        </form>
      </div>

      {/* Display uploaded images */}
      <h2 className="section-title">Your Uploaded Wallpapers</h2>

      <div className="masonry">
        {myUploads.map((img) => (
          <div key={img.id} className="masonry-item">
            <img src={img.url} alt={img.title} />
          </div>
        ))}
      </div>
    </div>
  );
}

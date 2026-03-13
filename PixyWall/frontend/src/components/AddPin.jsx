import { useState } from "react";
import API from "../api";

export default function AddPin({ onUploaded }) {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");

  async function upload() {
    if (!file) return alert("Select an image");

    const formData = new FormData();
    formData.append("image", file);
    formData.append("title", title);

    try {
      await API.post("/images/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      alert("Uploaded!");
      setFile(null);
      setTitle("");
      onUploaded();
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  }

  return (
    <div className="card" style={{ padding: 20 }}>
      <h3>Upload Wallpaper</h3>

      <input 
        type="file" 
        onChange={(e) => setFile(e.target.files[0])}
      />
      <input
        className="input-field"
        placeholder="Title (optional)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button className="primary" onClick={upload}>Upload</button>
    </div>
  );
}

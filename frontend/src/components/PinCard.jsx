import API from "../api";
import { useState } from "react";

export default function PinCard({ img }) {
  const token = localStorage.getItem("token");
  const [saved, setSaved] = useState(false);

  // ===========================
  // SAVE IMAGE
  // ===========================
  async function saveImage() {
    if (!token) return alert("Login required");

    // Debug log to confirm correct URL
    console.log("Calling SAVE:", `/images/${img.id}/save`);

    try {
      await API.post(`/images/${img.id}/save`);
      setSaved(true);

      // Small animation effect
      setTimeout(() => setSaved(false), 600);
    } catch (error) {
      console.error("Save error:", error.response?.data || error.message);
      alert("Failed to save this wallpaper.");
    }
  }

  // ===========================
  // DOWNLOAD IMAGE
  // ===========================
  async function downloadImage() {
    try {
      const res = await API.get(`/images/${img.id}/download`, {
        responseType: "blob"
      });

      const url = URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement("a");
      a.href = url;
      a.download = img.original_name || "wallpaper.jpg";
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Download error:", err);
      alert("Failed to download image.");
    }
  }

  return (
    <div className="pin-card">
      <img src={img.url} alt={img.title} className="pin-image" />

      <div className="pin-card-title">{img.title}</div>

      <div className="card-actions">
        <button className="pink-btn" onClick={downloadImage}>
          Download
        </button>

        <span
          className={`heart ${saved ? "saved" : ""}`}
          onClick={saveImage}
        >
          ❤️
        </span>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import API from "../api";
import PinCard from "../components/PinCard";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [saved, setSaved] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  async function loadProfile() {
    try {
      const res = await API.get("/users/me", {
        headers: { Authorization: "Bearer " + localStorage.getItem("token") }
      });

      setUser(res.data.user);
      setLoading(false);
    } catch (err) {
      console.error("Profile load error:", err);
      setLoading(false);
    }
  }

  async function loadSaved() {
    try {
      const res = await API.get("/images/saved", {
        headers: { Authorization: "Bearer " + localStorage.getItem("token") }
      });

      setSaved(res.data);
    } catch (err) {
      console.error("Saved images load error:", err);
    }
  }

  useEffect(() => {
    loadProfile();
    loadSaved();
  }, []);

  if (loading) return <h2 className="loading">Loading…</h2>;
  if (!user) return <h2 className="loading">User not found</h2>;

  return (
    <div className="profile-page">
      
      {/* Profile Header Card */}
      <div className="profile-header-card">

        <div className="profile-img-wrapper">
          <img
            src={user.profile_pic_url || "/default-avatar.png"}
            alt="Profile"
            className="profile-img"
          />
        </div>

        <h2 className="profile-username">@{user.username}</h2>
        <h3 className="profile-name">{user.name}</h3>

        {user.bio && <p className="profile-bio">“{user.bio}”</p>}

        <div className="profile-details">
          <p>📅 Joined: <strong>{user.created_at?.slice(0, 10)}</strong></p>
          {user.dob && <p>🎂 DOB: <strong>{user.dob}</strong></p>}
          <p>📧 Email: <strong>{user.email}</strong></p>
        </div>

        {/* <button className="edit-btn" onClick={() => navigate("/edit-profile")}>
          Edit Profile
        </button> */}

      </div>

      {/* Saved Images */}
      <h2 className="section-title">Saved Wallpapers ❤️</h2>

      <div className="masonry">
        {saved.length === 0 ? (
          <p className="no-saved">No saved images yet.</p>
        ) : (
          saved.map((img) => (
            <PinCard key={img.id} img={img} isSavedPage={true} refresh={loadSaved} />
          ))
        )}
      </div>
    </div>
  );
}

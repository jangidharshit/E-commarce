import React from "react";
import { useNavigate, Link } from "react-router-dom";
import "../style/profile.css";

function Profile() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/"); // Home or Login pe redirect
  };

  return (
    <div className="profile-page">
      <div className="profile-details">
        <h2>My Profile</h2>
        <p><strong>Name:</strong> Harshit Jangid</p>
        <p><strong>Email:</strong> proharshit541@gmail.com</p>
        <p><strong>Phone:</strong> +91-9876543210</p>
        <p><strong>Location:</strong> Jaipur, Rajasthan</p>
        <p><strong>Joined:</strong> Jan 2025</p>
        <p><strong>Membership:</strong> Premium User</p>

        <div style={{ marginTop: "25px" }}>
          <Link to="/edit-profile" className="edit-btn">Edit Profile</Link>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>
    </div>
  );
}

export default Profile;

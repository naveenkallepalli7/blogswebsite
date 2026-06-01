// src/pages/ChangePassword.jsx
import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

const ChangePassword = () => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();

  const handleChangePassword = async (e) => {
    e.preventDefault();
    try {
      const res = await API.put(
        `/users/${userId}/password`,
        { currentPassword, newPassword }
      );

      alert(res.data.message || "Password changed successfully!");
      navigate("/profile");
    } catch (err) {
      console.error("Change password error:", err.response?.data || err.message);
      alert(err.response?.data.message || "Failed to change password");
    }
  };

  return (
    <div className="form-container">
      <h2>Change Password</h2>
      <form onSubmit={handleChangePassword}>
        <input
          type="password"
          placeholder="Current Password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
        />
        <button type="submit">Update Password</button>
      </form>
    </div>
  );
};

export default ChangePassword;

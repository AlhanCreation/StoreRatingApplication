import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { updatePassword } from "../services/authService";
import toast from "react-hot-toast";

export function UpdatePassword() {
  const navigate = useNavigate();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const validateNewPassword = (password) => {
    if (password.length < 8 || password.length > 16) {
      return "New password must be between 8 and 16 characters long";
    }
    if (!/(?=.*[A-Z])(?=.*[!@#$%^&*])/.test(password)) {
      return "New password must contain at least one uppercase letter and one special character (!@#$%^&*)";
    }
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateNewPassword(newPassword);
    if (validationError) {
      toast.error(validationError);
      return;
    }
    try {
      await updatePassword(currentPassword, newPassword);
      toast.success("Password updated successfully!");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      const errorMsg = err.message || "Password update failed";
      toast.error(errorMsg);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Update Password</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="currentPassword">
              Current Password
            </label>
            <input
              type="password"
              id="currentPassword"
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 mb-2" htmlFor="newPassword">
              New Password
            </label>
            <input
              type="password"
              id="newPassword"
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition duration-200"
          >
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}

export default UpdatePassword;

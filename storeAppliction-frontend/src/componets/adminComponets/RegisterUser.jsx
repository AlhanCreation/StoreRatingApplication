import React, { useState } from "react";
import BaseService from "../../services/BaseService";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const roles = [
  { value: "Normal User", label: "Normal User" },
  { value: "Store Owner", label: "Store Owner" },
  { value: "System Administrator", label: "System Administrator" }
];

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex =
  /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;

const RegisterUser = () => {
	  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    role: roles[0].value
  });
  const [fieldErrors, setFieldErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setFieldErrors({ ...fieldErrors, [e.target.name]: "" }); 
  };

  const validateForm = () => {
    const errors = {};
    if (!form.name.trim()) {
      errors.name = "Name is required.";
    }
    if (!emailRegex.test(form.email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (!passwordRegex.test(form.password)) {
      errors.password =
        "Password must be at least 8 characters, include one uppercase letter and one special character.";
    }
    if (!form.address.trim()) {
      errors.address = "Address is required.";
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      toast.error("Please fix the validation errors.");
      return;
    }
    setFieldErrors({});
    try {
      await BaseService.post("/api/users", form);
      toast.success("User registered successfully!");
      setForm({
        name: "",
        email: "",
        password: "",
        address: "",
        role: roles[0].value
      });
	 setTimeout(() => {
		navigate('/admin/users');
	  }, 1500);
    } catch (err) {
      const errors = err.response?.data?.errors;
      const message = err.response?.data?.message;
      if (errors && typeof errors === "object") {
        setFieldErrors(errors);
        toast.error(message || "Please fix the validation errors.");
      } else if (typeof err.response?.data === "string") {
        toast.error(err.response.data);
      } else {
        toast.error(
          message || "Failed to register user. Please try again."
        );
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-8 space-y-6 mt-10"
    >
      <h2 className="text-2xl font-bold mb-2 text-center">Register User</h2>
      <div>
        <label className="block mb-1 font-medium">Name:</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring ${fieldErrors.name ? "border-red-500" : "border-gray-300"}`}
        />
        {fieldErrors.name && (
          <p className="text-red-500 text-sm mt-1">{fieldErrors.name}</p>
        )}
      </div>
      <div>
        <label className="block mb-1 font-medium">Email:</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
          className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring ${fieldErrors.email ? "border-red-500" : "border-gray-300"}`}
        />
        {fieldErrors.email && (
          <p className="text-red-500 text-sm mt-1">{fieldErrors.email}</p>
        )}
      </div>
      <div>
        <label className="block mb-1 font-medium">Password:</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          required
          className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring ${fieldErrors.password ? "border-red-500" : "border-gray-300"}`}
        />
        {fieldErrors.password && (
          <p className="text-red-500 text-sm mt-1">{fieldErrors.password}</p>
        )}
      </div>
      <div>
        <label className="block mb-1 font-medium">Address:</label>
        <input
          type="text"
          name="address"
          value={form.address}
          onChange={handleChange}
          required
          className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring ${fieldErrors.address ? "border-red-500" : "border-gray-300"}`}
        />
        {fieldErrors.address && (
          <p className="text-red-500 text-sm mt-1">{fieldErrors.address}</p>
        )}
      </div>
      <div>
        <label className="block mb-1 font-medium">Role:</label>
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
        >
          {roles.map((role) => (
            <option key={role.value} value={role.value}>
              {role.label}
            </option>
          ))}
        </select>
        {fieldErrors.role && (
          <p className="text-red-500 text-sm mt-1">{fieldErrors.role}</p>
        )}
      </div>
      <button
        type="submit"
        className="w-full bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition"
      >
        Register
      </button>
    </form>
  );
};

export default RegisterUser;
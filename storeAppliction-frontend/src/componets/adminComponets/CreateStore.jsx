import React, { useEffect, useState } from "react";
import BaseService from "../../services/BaseService";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const CreateStore = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    owner_email: ""
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [ownerEmails, setOwnerEmails] = useState([]);

  useEffect(() => {
    const fetchStoreOwners = async () => {
      try {
        const res = await BaseService.get("/api/users");
        const storeOwners = res.data
          .filter(user => user.role === "Store Owner")
          .map(user => user.email);
        setOwnerEmails(storeOwners);
      } catch (err) {
        toast.error("Failed to load store owners.");
        setOwnerEmails([]);
      } finally {
        setLoadingOwners(false);
      }
    };
    fetchStoreOwners();
  }, []);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validate = () => {
    const errors = {};
    if (!form.name.trim()) {
      errors.name = "Store name is required.";
    }
    if (!emailRegex.test(form.email)) {
      errors.email = "Please enter a valid store email address.";
    }
    if (!form.address.trim()) {
      errors.address = "Store address is required.";
    }
    if (!form.owner_email) {
      errors.owner_email = "Please select an owner email.";
    } else if (!emailRegex.test(form.owner_email)) {
      errors.owner_email = "Please select a valid owner email.";
    }
    return errors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setFieldErrors({ ...fieldErrors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      toast.error("Please fix the validation errors.");
      return;
    }
    setFieldErrors({});
    try {
      await BaseService.post("/api/stores", form);
      toast.success("Store created successfully!");
      setForm({
        name: "",
        email: "",
        address: "",
        owner_email: ""
      });
      setTimeout(() => {
        navigate("/admin/stores");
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
          message || "Failed to create store. Please try again."
        );
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-8 space-y-6 mt-10"
    >
      <h2 className="text-2xl font-bold mb-2 text-center">Create Store</h2>
      <div>
        <label className="block mb-1 font-medium">Store Name:</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring ${
            fieldErrors.name ? "border-red-500" : "border-gray-300"
          }`}
        />
        {fieldErrors.name && (
          <p className="text-red-500 text-sm mt-1">{fieldErrors.name}</p>
        )}
      </div>
      <div>
        <label className="block mb-1 font-medium">Store Email:</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
          className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring ${
            fieldErrors.email ? "border-red-500" : "border-gray-300"
          }`}
        />
        {fieldErrors.email && (
          <p className="text-red-500 text-sm mt-1">{fieldErrors.email}</p>
        )}
      </div>
      <div>
        <label className="block mb-1 font-medium">Store Address:</label>
        <input
          type="text"
          name="address"
          value={form.address}
          onChange={handleChange}
          required
          className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring ${
            fieldErrors.address ? "border-red-500" : "border-gray-300"
          }`}
        />
        {fieldErrors.address && (
          <p className="text-red-500 text-sm mt-1">{fieldErrors.address}</p>
        )}
      </div>
      <div>
        <label className="block mb-1 font-medium">Owner Email:</label>
        <select
          name="owner_email"
          value={form.owner_email}
          onChange={handleChange}
          className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring ${
            fieldErrors.owner_email ? "border-red-500" : "border-gray-300"
          }`}
          required
        >
          <option value="">Select owner email</option>
          {ownerEmails.map(email => (
            <option key={email} value={email}>
              {email}
            </option>
          ))}
        </select>
        {fieldErrors.owner_email && (
          <p className="text-red-500 text-sm mt-1">{fieldErrors.owner_email}</p>
        )}
      </div>
      <button
        type="submit"
        className="w-full bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition"
      >
        Create Store
      </button>
    </form>
  );
};

export default CreateStore;
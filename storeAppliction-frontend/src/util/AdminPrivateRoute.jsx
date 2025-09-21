import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

const AdminPrivateRoute = ({ children }) => {
  const { user } = useContext(AuthContext);

  return user && user.role === "System Administrator" ? children : <Navigate to="/" replace />;
};

export default AdminPrivateRoute;
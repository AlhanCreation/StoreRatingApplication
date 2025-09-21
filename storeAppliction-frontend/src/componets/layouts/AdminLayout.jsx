import React from "react";
import AdminNavbar from "../common/AdminNavbar";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <>
      <AdminNavbar />
      <main className="pt-16">
        <Outlet />
      </main>
    </>
  );
};

export default AdminLayout;
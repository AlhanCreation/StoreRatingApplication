import React from "react";
import { Routes, Route } from "react-router-dom";

// Layouts
import LandingLayout from "./componets/layouts/LandingLayout";
import AdminLayout from "./componets/layouts/AdminLayout";
import StoreLayout from "./componets/layouts/StoreLayout";

// Pages - Landing
import Home from "./pages/LandingHome";
import Login from "./pages/Login";
import Logout from "./pages/Logout";
import Register from "./pages/Register";
import UpdatePassword from "./pages/UpdatePassword";

// Pages - Store
import StoreList from "./pages/storePages/StoreList";
import Store from "./pages/storePages/Store";
import StoreDashboard from "./pages/StoreDashboard";

// Pages - Admin
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsersList from "./pages/AdminUsersList";
import AdminStoresList from "./pages/AdminStoresList";

// Pages - NotFound
import NotFound from "./pages/NotFound";

// Components - Admin
import RegisterAnyUser from "./componets/adminComponets/RegisterUser";
import CreateStore from "./componets/adminComponets/CreateStore";

// Utils - Routes
import PrivateRoute from "./util/PrivateRoute";
import AdminPrivateRoute from "./util/AdminPrivateRoute";
import StoreOwnerPrivateRoute from "./util/StoreOwnerPrivateRoute";

function App() {
  return (
    <Routes>
      {/* Public Routes - Landing Layout */}
      <Route path="/" element={<LandingLayout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="logout" element={<Logout />} />
        <Route path="register" element={<Register />} />
        <Route path="storesList" element={<PrivateRoute><StoreList /></PrivateRoute>} />
        <Route path="store/:id" element={<PrivateRoute><Store /></PrivateRoute>} />
        <Route path="update-password" element={<PrivateRoute><UpdatePassword /></PrivateRoute>} />
      </Route>

      {/* Admin Routes - Admin Layout */}
      <Route  path="/admin" element={  <AdminPrivateRoute>  <AdminLayout />   </AdminPrivateRoute>  } >
        <Route index element={<AdminDashboard />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsersList />} />
        <Route path="stores" element={<AdminStoresList />} />
        <Route path="register-user" element={<RegisterAnyUser />} />
        <Route path="create-store" element={<CreateStore />} />
      </Route>

      {/* Store Owner Routes - Store Layout */}
      <Route path="/store-owner" element={<StoreOwnerPrivateRoute>  <StoreLayout />  </StoreOwnerPrivateRoute>}>
      <Route index element={<StoreDashboard />} />
      </Route>

      {/* Not Found Route */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default App;
import React from "react";
import LandingNavbar from "../common/LandingPageNavBar";
import { Outlet } from "react-router-dom";

const LandingLayout = () => {
  return (
    <>
      <LandingNavbar />
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default LandingLayout;
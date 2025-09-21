import React from "react";
import { Outlet } from "react-router-dom";
import LandingPageNavBar from "../common/LandingPageNavBar";

const StoreLayout = () => {
  return (
    <>
	  <LandingPageNavBar />
      <main className="pt-16">
        <Outlet />
      </main>
    </>
  );
};

export default StoreLayout;
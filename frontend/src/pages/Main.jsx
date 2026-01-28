import React from "react";
import Header from "../components/layouts/Header";
import { Outlet } from "react-router-dom";

const Main = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="flex-1 p-4 rounded-sm bg-[#EFF6F8]">
        <Outlet />
      </div>
    </div>
  );
};

export default Main;

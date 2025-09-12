import React, { useState } from "react";
import SideBar from "./SideBar";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function HomeScreen() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {/* Navbar */}
      <Navbar setIsOpen={setIsOpen} />

      <div className="flex min-h-screen ">
        {/* Sidebar */}
        <div
          className={`fixed md:relative top-0 left-0 min-h-[100%] w-64 bg-slate-200 shadow-lg z-50 
          transform transition-transform duration-500
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:w-[20%]`}
        >
          <SideBar />
        </div>

        {/* Overlay (mobile only) */}
        {isOpen && (
          <div
            onClick={() => setIsOpen(false)}
            className=" fixed inset-0 bg-transparent bg-opacity-50 md:hidden  z-40  min-h-[100%]"
          ></div>
        )}

        {/* Content Area */}
        <div className="w-full md:w-[80%] p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

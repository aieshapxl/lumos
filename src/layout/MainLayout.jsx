import React from "react";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const MainLayout = () => {
  console.log("main layout working")
  return (
    <div className="min-h-screen bg-[#f7f2f1]">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl px-6 py-8">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default MainLayout;

import React from "react";
import Navbar from "../navbar/Navber";
import Footer from "../footer/Footer";
import { Outlet } from "react-router-dom";

export default function Layer() {
  return (
    <>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />

        <main className="flex-grow-1">
          <Outlet />
        </main>

        <Footer />
      </div>
    </>
  );
}

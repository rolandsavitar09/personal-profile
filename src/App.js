import React from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="font-poppins bg-white text-bodyText">
      <Navbar />
      <Home />
      <Footer />
    </div>
  );
}
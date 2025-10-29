import React from "react";
import lovePink from "../assets/images/lovepink.svg";

export default function Footer() {
  return (
    <footer
      className="w-full bg-white py-4 flex flex-col md:flex-row items-center justify-center gap-2 text-center"
      style={{
        fontFamily: "Poppins, sans-serif",
        fontWeight: "400",
        fontSize: "14px",
        color: "#5A5F73",
      }}
    >
      <p className="flex items-center gap-2">
        © 2024 <span className="font-medium text-gray-800">Rama Putra.</span> Crafted with
        <img
          src={lovePink}
          alt="love"
          className="w-4 h-4 inline-block align-middle"
        />
        in Jakarta.
      </p>
    </footer>
  );
}
import React from "react";
import hiremeIcon from "../assets/images/hireme-icon.svg"; // ✅ Import ikon Hire Me

export default function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-transparent">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between font-poppins">
        {/* Logo */}
        <div className="text-[20px] font-bold text-[#1E1E1E]">
          MyProfile
        </div>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-10 text-[16px] font-semibold text-[#1E1E1E]">
          <li><a href="#about" className="hover:text-[#7755FF] transition">About</a></li>
          <li><a href="#skills" className="hover:text-[#7755FF] transition">Skills</a></li>
          <li><a href="#portfolio" className="hover:text-[#7755FF] transition">Portofolio</a></li>
          <li><a href="#contact" className="hover:text-[#7755FF] transition">Contact</a></li>
        </ul>

        {/* Hire Me Button */}
        <div className="hidden md:block">
          <button
            className="flex items-center gap-2 px-5 py-2 rounded-lg text-white font-semibold text-[16px] shadow-md
              bg-gradient-to-r from-[#7755FF] to-[#FF54B0] hover:opacity-95 transition"
            aria-label="Hire me"
          >
            <img
              src={hiremeIcon}
              alt="Hire Me Icon"
              className="w-4 h-4"
            />
            Hire Me
          </button>
        </div>

        {/* Mobile menu placeholder */}
        <div className="md:hidden">
          <button className="p-2 rounded-md border border-gray-200">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 text-gray-700"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
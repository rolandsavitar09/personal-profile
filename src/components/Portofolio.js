// src/components/Portofolio.js
import React from "react";
import uiuxImg from "../assets/images/uiux-portofolio.svg";
import mobileImg from "../assets/images/mobile-portofolio.svg";
import motionImg from "../assets/images/motion-portofolio.svg";
import dribbbleIcon from "../assets/images/drible-icon.svg";

export default function Portofolio() {
  const projects = [
    {
      title: "Dashboard Web App",
      desc: "UI/UX, Frontend",
      img: uiuxImg,
      badge: "UI Design",
      badgeColor: "#7755FF",
    },
    {
      title: "Mobile App Landing",
      desc: "Design, Branding",
      img: mobileImg,
      badge: "Mobile App",
      badgeColor: "#FF54B0",
    },
    {
      title: "Motion Graphic",
      desc: "Animation, Branding",
      img: motionImg,
      badge: "Motion",
      badgeColor: "#EAB308",
    },
  ];

  return (
    <section id="portfolio" className="py-20 px-6 lg:px-8 bg-white text-center">
      {/* Title */}
      <h2
        className="mb-12"
        style={{
          fontFamily: "Poppins, sans-serif",
          fontWeight: 700,
          fontSize: 30,
          color: "#232946",
        }}
      >
        Portfolio
      </h2>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((p) => (
          <article
            key={p.title}
            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300"
          >
            {/* Image + Badge */}
            <div className="relative">
              <img
                src={p.img}
                alt={p.title}
                className="w-full h-56 object-cover"
              />

              {/* Badge */}
              <div
                className="absolute right-4 top-4 px-3 py-1 rounded-full bg-white shadow-md"
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 600,
                  fontSize: 12,
                  color: p.badgeColor,
                  border: `1px solid ${p.badgeColor}`,
                }}
              >
                {p.badge}
              </div>
            </div>

            {/* Text */}
            <div className="p-6 text-left bg-white">
              <h3
                className="mb-2"
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 700,
                  fontSize: 18,
                  color: "#232946",
                }}
              >
                {p.title}
              </h3>
              <p
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 400,
                  fontSize: 14,
                  color: "#6B7280",
                }}
              >
                {p.desc}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Button */}
      <div className="mt-12 flex justify-center">
        <button
          className="inline-flex items-center gap-3 px-6 py-3 rounded-full text-white font-semibold shadow-md hover:shadow-lg transition-all"
          style={{
            background: "linear-gradient(90deg, #7755FF 0%, #FF54B0 100%)",
            fontFamily: "Poppins, sans-serif",
            fontSize: 16,
          }}
          onClick={() => window.open("https://dribbble.com", "_blank")}
        >
          <img
            src={dribbbleIcon}
            alt="Dribbble"
            className="w-5 h-5 object-contain"
          />
          <span>More on Dribbble</span>
        </button>
      </div>
    </section>
  );
}
// src/components/SkillsSection.js
import React from "react";
import uiuxIcon from "../assets/images/uiux-icon.svg";
import codeIcon from "../assets/images/code-icon.svg";
import penIcon from "../assets/images/pen-icon.svg";
import flashIcon from "../assets/images/flash-icon.svg";

export default function SkillsSection() {
  const skills = [
    {
      title: "UI/UX Design",
      desc: "Figma, Adobe XD, Sketch",
      color: "#F0E7FF",
      icon: uiuxIcon,
    },
    {
      title: "Frontend Dev",
      desc: "React, Vue, Tailwind",
      color: "#E0EAFE",
      icon: codeIcon,
    },
    {
      title: "Branding",
      desc: "Logo, Identity, Print",
      color: "#FFE978",
      icon: penIcon,
    },
    {
      title: "Motion Graphic",
      desc: "After Effects, Lottie",
      color: "#E0EAFE",
      icon: flashIcon,
    },
  ];

  return (
    <section
      id="skills"
      className="py-20 px-8 bg-white text-center flex flex-col items-center"
    >
      {/* Title */}
      <h2
        className="mb-12"
        style={{
          fontFamily: "Poppins, sans-serif",
          fontWeight: "700",
          fontSize: "30px",
          color: "#232946",
        }}
      >
        My Skills
      </h2>

      {/* Skill Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl">
        {skills.map((s, index) => (
          <div
            key={index}
            className="p-8 rounded-2xl transition-all duration-300 hover:scale-105"
            style={{
              backgroundColor: s.color,
              boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
            }}
          >
            <div className="flex flex-col items-center text-center">
              <img
                src={s.icon}
                alt={s.title}
                className="w-10 h-10 mb-4"
              />
              <p
                className="mb-1"
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: "700",
                  fontSize: "18px",
                  color: "#232946",
                }}
              >
                {s.title}
              </p>
              <p
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: "400",
                  fontSize: "14px",
                  color: "#5A5F73",
                }}
              >
                {s.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
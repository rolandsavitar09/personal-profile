import React from "react";
import profile from "../assets/images/profile-2.svg";
import centang from "../assets/images/centang.svg";
import hireme from "../assets/images/hireme-icon.svg";

export default function AboutSection() {
  const skills = ["UI/UX Designer", "Web Development", "Branding", "Motion Graphics"];

  return (
    <section
      id="about"
      className="py-20 px-8 flex flex-col md:flex-row justify-center items-center gap-10 bg-white"
    >
      {/* Profile Image */}
      <img
        src={profile}
        alt="Profile"
        className="w-64 h-64 object-contain rounded-2xl"
      />

      {/* Text Content */}
      <div className="max-w-lg text-left">
        <h2
          className="mb-3"
          style={{
            fontFamily: "Poppins, sans-serif",
            fontWeight: "700",
            fontSize: "30px",
            color: "#000000",
          }}
        >
          About Me
        </h2>

        <p
          className="mb-5"
          style={{
            fontFamily: "Poppins, sans-serif",
            fontWeight: "400",
            fontSize: "18px",
            color: "#5A5F73",
            lineHeight: "1.7",
          }}
        >
          Hi! I’m <span className="font-semibold text-black">Rama Putra</span>, a passionate designer
          and frontend developer. With a background in visual design and a love for coding,
          I build websites and apps that are not only stunning but also user-friendly.
        </p>

        {/* Skill Tags */}
        <div className="flex flex-wrap gap-3 mb-6">
          {skills.map((tag) => (
            <span
              key={tag}
              className="flex items-center gap-2 bg-[#F4F1FF] text-[#7755FF] px-4 py-2 rounded-xl"
              style={{
                fontFamily: "Poppins, sans-serif",
                fontWeight: "600",
                fontSize: "14px",
              }}
            >
              <img src={centang} alt="check" className="w-4 h-4" />
              {tag}
            </span>
          ))}
        </div>

        {/* Button */}
        <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#7755FF] to-[#B56BFF] text-white rounded-xl shadow-lg transition-all hover:scale-105">
          <img src={hireme} alt="hire me" className="w-5 h-5" />
          <span
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: "600",
              fontSize: "16px",
            }}
          >
            Let’s Connect
          </span>
        </button>
      </div>
    </section>
  );
}
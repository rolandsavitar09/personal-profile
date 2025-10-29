// src/components/ProfileCard.js
import React from "react";
import profile from "../assets/images/profile-1.svg";
import instagram from "../assets/images/instagram.svg";
import github from "../assets/images/github.svg";
import bluetooth from "../assets/images/bluetoothmesh.svg";
import linkedin from "../assets/images/linkedin.svg";

export default function ProfileCard() {
  return (
    <section
      aria-label="Hero"
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(90deg,#E0EAFE 0%, #F9E5FF 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto px-8 py-24 lg:py-32 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
        {/* left text */}
        <div className="lg:col-span-7">
          <p className="text-[14px] font-bold text-[#7755FF] font-poppins mb-3">
            Hello, I'm
          </p>

          <h1 className="text-[48px] font-extrabold leading-tight text-[#232946] font-poppins max-w-2xl">
            Rama Putra{" "}
            <span className="block">
              Creative Designer & Frontend Developer
            </span>
          </h1>

          <p className="mt-6 text-[18px] text-[#5A5F73] max-w-xl font-poppins">
            Passionate in creating beautiful and functional digital experiences. I
            love blending creativity with technology to make impactful solutions
            for users and brands.
          </p>

          {/* buttons */}
          <div className="mt-8 flex items-center gap-4">
            <button className="px-5 py-3 bg-gradient-to-r from-[#7755FF] to-[#FF54B0] text-white rounded-xl shadow-md font-semibold">
              See My Work
            </button>

            <button className="px-5 py-3 border border-[#7755FF] text-[#7755FF] rounded-xl font-semibold">
              Contact Me
            </button>
          </div>

          {/* social icons */}
          <div className="mt-6 flex items-center gap-4">
            <img src={instagram} alt="instagram" className="w-6 h-6" />
            <img src={github} alt="github" className="w-6 h-6" />
            <img src={bluetooth} alt="dribbble" className="w-6 h-6" />
            <img src={linkedin} alt="linkedin" className="w-6 h-6" />
          </div>
        </div>

        {/* right profile area */}
        <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
          {/* background circle */}
          <div
            aria-hidden
            className="absolute"
            style={{
              width: 180,
              height: 180,
              borderRadius: "50%",
              right: "calc(50% - 120px)",
              top: 0,
              transform: "translate(24px,-24px)",
              background:
                "linear-gradient(135deg, #FF54B0 0%, #7755FF 50%, #FFE978 100%)",
              zIndex: 0,
            }}
          />

          {/* profile image */}
          <div
            className="relative flex items-center justify-center"
            style={{
              width: 260,
              height: 260,
              zIndex: 10,
            }}
          >
            <img
              src={profile}
              alt="Rama Putra"
              className="rounded-full object-cover"
              style={{
                width: 300,
                height: 300,
                borderRadius: "50%",
                zIndex: 20,
                position: "relative",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
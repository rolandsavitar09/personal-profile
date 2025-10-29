import React from "react";
import ProfileCard from "../components/ProfileCard";
import AboutSection from "../components/AboutSection";
import SkillsSection from "../components/SkillsSection";
import Portofolio from "../components/Portofolio";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <>
      <ProfileCard />
      <AboutSection />
      <SkillsSection />
      <Portofolio />
      <Contact />
    </>
  );
}
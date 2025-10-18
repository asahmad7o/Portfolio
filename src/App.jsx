import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Contact from "./components/Contact";
import EducationSkills from "./components/EducationSkills";
import FeaturedProjects from "./components/FeaturedProjects";
import ProjectDetail from "./components/ProjectDetail";

export default function App() {
  return (
    <div className="bg-[#0d1117] text-white min-h-screen overflow-x-hidden">
      <Navbar />

      <Routes>
        {/* ✅ Main portfolio home page */}
        <Route
          path="/"
          element={
            <>
              <section id="home"><Hero /></section>
              <section id="about"><About /></section>
              <section id="services"><Services /></section>
              <section id="skills"><EducationSkills /></section>
              <section id="projects"><FeaturedProjects /></section>
              <section id="contact"><Contact /></section>
            </>
          }
        />

        {/* ✅ Dynamic project details page */}
        <Route path="/project/:id" element={<ProjectDetail />} />
      </Routes>
    </div>
  );
}

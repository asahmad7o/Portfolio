import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { projectsData } from "../utils/constants/text";

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projectsData.find((p) => p.id.toString() === id);

  const images = project?.images?.length > 0 ? project.images : [project.img];
  const [mainImage, setMainImage] = useState(images[0]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-white bg-[#0d1117]">
        <h2 className="text-3xl font-bold mb-4">Project not found</h2>
        <Link to="/" className="text-yellow-500 underline">
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <section className="bg-[#0d1117] min-h-screen text-gray-200 px-6 py-4 md:py-16">
      <div className="max-w-6xl mx-auto">
        {/* 🔙 Back Button */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="justify-start"
        >
          <Link
            to="/"
            className="bg-yellow-500 p-3 text-black rounded-lg hover:text-yellow-400 transition text-sm md:text-base font-semibold"
          >
            ← Back to Projects
          </Link>
        </motion.div>

        {/* 🏷️ Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-4xl md:text-5xl font-extrabold text-yellow-500 mt-15 mb-4 text-center md:text-left"
        >
          {project.title}
        </motion.h2>

        {/* 📄 Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-gray-300 text-base md:text-lg leading-relaxed mb-10 max-w-3xl text-center md:text-left mx-auto md:mx-0"
        >
          {project.desc}
        </motion.p>

{/* 🖼️ Image + Thumbnails Side-by-Side */}
<div className="flex flex-col md:flex-row gap-6 mb-12 items-center md:items-start justify-center text-center md:text-left">
  {/* Main Image (Left) */}
  <motion.div
    key={mainImage}
    layoutId="mainImage"
    transition={{ duration: 0.6, ease: "easeInOut" }}
    className="flex-1 flex justify-center items-center"
  >
    <img
      src={mainImage}
      alt={project.title}
      className="w-full h-auto max-h-[85vh] object-contain rounded-xl shadow-lg border border-gray-800 hover:shadow-yellow-500/30 transition-shadow duration-500"
    />
  </motion.div>

  {/* Thumbnails (Right) */}
  <div className="flex md:flex-col flex-row md:gap-4 gap-3 justify-center md:justify-start items-center">
    {images.map((img, idx) => (
      <motion.img
        key={idx}
        src={img}
        alt={`${project.title} ${idx}`}
        onClick={() => setMainImage(img)}
        whileHover={{ scale: 1.1, rotate: 1 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 250, damping: 15 }}
        className={`cursor-pointer rounded-lg border-2 w-24 h-24 object-cover transform transition-all duration-300 ${
          mainImage === img
            ? "border-yellow-500 scale-105 shadow-lg shadow-yellow-500/30"
            : "border-gray-700 hover:border-yellow-400 hover:shadow-md hover:shadow-yellow-400/20"
        }`}
      />
    ))}
  </div>
</div>



        {/* 🧠 Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-10 text-center md:text-left"
        >
          <h3 className="text-2xl font-semibold mb-4 text-white">
            Technologies Used:
          </h3>
          <div className="flex flex-wrap gap-3 justify-center md:justify-start">
            {project.tech.map((t, idx) => (
              <motion.span
                key={idx}
                whileHover={{ scale: 1.1 }}
                className="bg-yellow-500 text-black px-4 py-2 rounded-full text-sm font-semibold shadow-md hover:bg-yellow-400 transition"
              >
                {t}
              </motion.span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}

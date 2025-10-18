import React, { useRef } from "react";
import { FaChartPie } from "react-icons/fa";
import { motion, useInView } from "framer-motion";
import CTAButton from "./ui/CTAButton";
import { aboutText } from "../utils/constants/text";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const textContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.3 } },
  };

  const textItem = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const borderVariant = {
    hidden: { x: 100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const cardVariant = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      y: [0, -10, 0],
      transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
    },
  };

  // ✅ Resume open handler
  const handleOpenResume = () => {
    // Make sure your resume file is inside public/ folder
    window.open("/resume.pdf", "_blank");
  };

  return (
    <section
      ref={ref}
      className="w-full px-4 sm:px-6 md:px-10 py-10 md:py-15 lg:py-20 max-w-7xl mx-auto bg-[#0d1117] flex flex-col md:flex-row items-center justify-between gap-10 md:gap-16"
    >
      {/* 🔹 Left Side - Text */}
      <motion.div
        className="md:w-1/2 w-full md:text-left text-center space-y-4 sm:space-y-5 md:space-y-6"
        variants={textContainer}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.h3
          className="text-yellow-500 uppercase tracking-widest text-xs sm:text-sm font-semibold"
          variants={textItem}
        >
          {aboutText.sectionTitle}
        </motion.h3>

        <motion.h1
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-snug"
          variants={textItem}
        >
          {aboutText.heading}
        </motion.h1>

        <motion.p
          className="text-gray-400 max-w-lg mx-auto md:mx-0 text-sm sm:text-base"
          variants={textItem}
        >
          {aboutText.description}
        </motion.p>

        {/* ✅ My Resume Button */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-6 pt-4"
          variants={textItem}
        >
          <CTAButton
            text="My Resume"
            onClick={handleOpenResume}
            className="hover:cursor-pointer hover:bg-yellow-600"
          />
        </motion.div>
      </motion.div>

      {/* 🔹 Right Side - Image with Border + Floating Card */}
      <div className="md:w-1/2 w-full flex justify-center relative mt-8 md:mt-0">
        <div className="relative">
          <img
            src="images/img.jpg"
            alt="Profile"
            className="w-[220px] sm:w-[280px] md:w-[350px] h-[300px] sm:h-[380px] md:h-[450px] object-cover rounded-lg shadow-lg relative z-10"
          />

          <motion.div
            className="absolute -top-3 sm:-top-4 -right-4 sm:-right-5 w-[180px] sm:w-[220px] md:w-[280px] h-[240px] sm:h-[300px] md:h-[360px] bg-yellow-500 rounded-lg z-0"
            variants={borderVariant}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          ></motion.div>

          <motion.div
            className="absolute bottom-[-15px] sm:bottom-[-20px] left-1/2 transform -translate-x-1/2 bg-[#1e1e1e] text-white p-3 sm:p-4 rounded-lg shadow-md flex items-center gap-2 sm:gap-3 w-[180px] sm:w-[200px] md:w-[220px] z-20"
            variants={cardVariant}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <FaChartPie className="text-gray-300 text-xl sm:text-2xl" />
            <div>
              <h4 className="text-xs sm:text-sm font-semibold">
                {aboutText.overlayCard.title}
              </h4>
              <p className="text-[10px] sm:text-xs text-gray-400">
                {aboutText.overlayCard.description}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

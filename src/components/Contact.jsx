import React from "react";
import { motion } from "framer-motion";
import { FaLinkedin, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6"; // for X (Twitter) icon

export default function Contact() {
  return (
    <section className="bg-[#0d1117] text-white flex flex-col items-center justify-center text-center py-20 px-4">
      {/* Heading */}
      <motion.h2
        className="text-4xl md:text-5xl font-extrabold mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Get in Touch with Me
      </motion.h2>

      {/* Email Button */}
      <motion.a
        href="mailto:ahmadsaeedas128@gmail.com"
        className="bg-yellow-500 text-black font-semibold py-4 px-8 rounded-md hover:bg-yellow-600 transition-all duration-300"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        📧 Send Email
      </motion.a>

      {/* Footer with Social Icons */}
      <motion.div
        className="flex gap-8 mt-12 text-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <a
          href="https://www.linkedin.com/in/ahmad-saeed-1a296a286?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-yellow-500 transition-colors"
        >
          <FaLinkedin />
        </a>

        <a
          href="https://x.com/as_ahmad7o?t=-pFEs1ivRLa6bXllkjpz4Q&s=09"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-yellow-500 transition-colors"
        >
          <FaXTwitter />
        </a>

        <a
          href="https://www.instagram.com/as_ahmad7o?igsh=MXZuMnNodTNjZmwzcw=="
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-yellow-500 transition-colors"
        >
          <FaInstagram />
        </a>
      </motion.div>
    </section>
  );
}

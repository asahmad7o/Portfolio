import React from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { projectsData } from "../utils/constants/text";
import { projectIcons } from "../utils/constants/icons";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

export default function FeaturedProjects() {
  const navigate = useNavigate();

  const { arrowleft: ArrowLeftIcon, arrowright: ArrowRightIcon } = projectIcons;

  const NextArrow = ({ onClick }) => (
    <div
      className="absolute top-1/2 right-2 transform -translate-y-1/2 z-10 cursor-pointer bg-[#111827] border border-gray-600 text-yellow-500 px-4 py-3 rounded-full flex items-center justify-center hover:bg-yellow-500 hover:text-black transition"
      onClick={onClick}
    >
      <ArrowRightIcon />
    </div>
  );

  const PrevArrow = ({ onClick }) => (
    <div
      className="absolute top-1/2 left-2 transform -translate-y-1/2 z-10 cursor-pointer bg-[#111827] border border-gray-600 text-yellow-500 px-4 py-3 rounded-full flex items-center justify-center hover:bg-yellow-500 hover:text-black transition"
      onClick={onClick}
    >
      <ArrowLeftIcon />
    </div>
  );

  const settings = {
    infinite: true,
    speed: 1000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="bg-[#0d1117] px-4 py-20 max-w-7xl mx-auto relative overflow-x-hidden">
      <div className="max-w-6xl mx-auto text-center relative">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
          Featured <span className="text-yellow-500">Projects</span>
        </h2>
        <p className="text-gray-400 mb-12">
          Browse through my best work — autoplay enabled but you can control with arrows 🚀
        </p>

        <Slider {...settings}>
          {projectsData.map((project) => (
            <div key={project.id} className="px-2">
              <motion.div className="relative bg-[#0d1117] border border-gray-700 rounded-xl overflow-hidden shadow-lg group">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-56 object-cover group-hover:opacity-80 transition"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition">
                  <button
                    onClick={() => navigate(`/project/${project.id}`)}
                    className="bg-yellow-500 text-black font-semibold py-2 px-4 rounded-md hover:bg-yellow-500 hover:cursor-pointer transition"
                  >
                    View Project
                  </button>
                </div>
                <div className="p-4 text-left">
                  <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                </div>
              </motion.div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}

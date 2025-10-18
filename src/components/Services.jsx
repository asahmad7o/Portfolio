import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { servicesData } from "../utils/constants/text";
import { serviceIcons } from "../utils/constants/icons";

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const container = { hidden: {}, visible: { transition: { staggerChildren: 0.3 } } };
  const headingVariant = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } };
  const cardVariant = { hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: "easeOut" } } };

  return (
    <section ref={ref} className="bg-black text-white py-10 md:py-15 lg:py-20 px-4 sm:px-6 md:px-8" id="services">
      {/* Heading */}
      <motion.div
        className="text-center mb-20"
        variants={container}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.h3
          className="text-yellow-500 uppercase tracking-wider font-semibold text-sm sm:text-base md:text-lg"
          variants={headingVariant}
        >
          {servicesData.sectionTitleSmall}
        </motion.h3>

        <motion.h2
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-4 leading-snug"
          variants={headingVariant}
        >
          {servicesData.sectionTitleBig}
        </motion.h2>
      </motion.div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10">
        {servicesData.services.map((service, index) => {
          const IconComponent = serviceIcons[service.iconKey];
          if (!IconComponent) return null;

          return (
            <motion.div
              key={index}
              className="relative border border-gray-700 rounded-xl px-6 py-12 text-center transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/20 group"
              variants={cardVariant}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              {/* Icon */}
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black px-4">
                <div className="flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-yellow-500 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent size={50} className="text-yellow-500 bg-black px-2" />
                </div>
              </div>

              {/* Text */}
              <h4 className="md:text-sm lg:text-xl xl:text-2xl font-semibold mt-8 mb-4">
                {service.title}
              </h4>
              <p className="text-gray-400 text-sm lg:text-base leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

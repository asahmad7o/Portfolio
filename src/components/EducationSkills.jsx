import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skillsData, educationData } from "../utils/constants/text";
import { skillIcons } from "../utils/constants/icons";

export default function EducationSkills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const container = { hidden: {}, visible: { transition: { staggerChildren: 0.2 } } };
  const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } };
  const cardVariant = { hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: "easeOut" } } };

  return (
    <section ref={ref} className="bg-[#0d1117] px-4 py-10 md:py-15 lg:py-20 max-w-7xl mx-auto">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-4xl md:text-5xl font-extrabold mb-6"
        >
          Education & <span className="text-yellow-500">Skills</span>
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ delay: 0.3 }}
          className="text-gray-400 max-w-2xl mx-auto mb-12"
        >
          A quick overview of my technical skills and educational background. Always learning, always improving. 🚀
        </motion.p>

        {/* Skills Grid */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8"
          variants={container}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {skillsData.map((skill, index) => {
            const IconComponent = skillIcons[skill.iconKey];
            return (
              <motion.div
                key={index}
                variants={cardVariant}
                whileHover={{ scale: 1.1, rotate: 3 }}
                className="bg-[#111827] border border-gray-700 rounded-xl p-6 flex flex-col items-center shadow-md hover:shadow-yellow-500/40 transition"
              >
                <div className={`text-5xl mb-4 ${skill.colorClass}`}>
                  <IconComponent />
                </div>
                <h3 className="text-lg font-semibold text-white">{skill.name}</h3>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Education Section */}
        <motion.div variants={container} initial="hidden" animate={isInView ? "visible" : "hidden"} className="mt-20">
          <h3 className="text-3xl font-bold text-center text-yellow-500 mb-12">🎓 Education Journey</h3>

          <div className="relative border-l-2 border-yellow-500 pl-8 space-y-10 max-w-3xl mx-auto">
            {educationData.map((edu, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                transition={{ delay: index * 0.2 }}
                className="bg-[#111827] border border-gray-700 rounded-lg p-6 shadow-md hover:shadow-yellow-500/40 transition"
              >
                <h4 className="text-xl font-bold text-white">{edu.degree}</h4>
                <p className="text-gray-400">{edu.institute}</p>
                <p className="text-sm text-gray-500 mt-2">{edu.details}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

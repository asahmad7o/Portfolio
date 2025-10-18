import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link as ScrollLink } from "react-scroll"; // 👈 Import react-scroll
import heroImg from "/images/hero.jpeg";
import { heroText } from "../utils/constants/text";
import CTAButton from "./ui/CTAButton";

// Animated Words
function AnimatedWords() {
  const words = heroText.animatedWords;
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <span className="relative inline-block h-12 w-32">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.6 }}
          className="absolute text-yellow-500 font-bold top-10 sm:top-8 lg:top-7 xl:top-1/2 left-0 transform -translate-y-1/2"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.3 } },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const floatImage = {
    animate: {
      y: [0, -15, 0],
      transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
    },
  };

  return (
    <section className="flex flex-col-reverse md:flex-row items-center justify-between px-10 py-10 md:py-15 lg:py-20 max-w-7xl mx-auto gap-3 md:gap-20 lg:gap-32">
      {/* Left Content */}
      <motion.div
        className="md:w-1/2 w-full space-y-6 text-center md:text-left"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.h1
          className="text-2xl sm:text-4xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-tight relative"
          variants={item}
        >
          {heroText.greeting}
          <br />
          {heroText.tagline} <AnimatedWords />
        </motion.h1>

        <motion.p
          className="text-gray-300 text-sm md:text-base lg:text-lg leading-relaxed"
          variants={item}
        >
          {heroText.description}
        </motion.p>

        {/* CTA Button — scrolls to Contact section */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-6 pt-4"
          variants={item}
        >
          <ScrollLink
            to="about" // 👈 id of your Contact section
            smooth={true}
            duration={600}
            offset={-50}
          >
            <CTAButton text="About me" className="hover:cursor-pointer hover:bg-yellow-600" /> {/* 👈 Updated text */}
          </ScrollLink>
        </motion.div>
      </motion.div>

      {/* Right Image (Curved Floating Shape) */}
      <motion.div
        className="md:w-1/2 w-full flex items-center justify-center mb-10 md:mb-0 relative"
        {...floatImage}
      >
        <div
          className="relative p-4 sm:p-5 md:p-6 border-[10px] border-yellow-500 transform -rotate-6 rounded-full 
                     w-[250px] h-[300px] sm:w-[280px] sm:h-[330px] lg:w-[350px] lg:h-[400px]"
          style={{
            borderRadius: "60% / 50%",
          }}
        >
          <img
            src={heroImg}
            alt="Hero"
            className="object-cover transform rotate-6 w-full h-full"
            style={{
              borderRadius: "65% / 50%",
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}

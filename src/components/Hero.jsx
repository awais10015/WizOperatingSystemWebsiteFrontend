import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="w-full p-6 sm:p-10 flex flex-col md:flex-row justify-between gap-10 max-w-7xl mx-auto"
    >
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="flex flex-col items-start gap-6 w-full md:w-1/2"
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black leading-tight">
          Your System, Your Rules!
        </h1>
        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
          WIZ OS is not just another operating system—it's a leap forward in speed,
          security, and user freedom. Whether you're a developer pushing boundaries, a
          creative professional, or someone who just wants a smooth, customizable
          experience, WIZ OS adapts to your needs. With its blazing-fast performance,
          advanced security architecture, and sleek customizable interface, it
          redefines what you can expect from your desktop environment.
          <br />
          <br />
          Backed by a passionate open-source community, WIZ OS is lightweight yet
          powerful, modern yet familiar. Every line of code is optimized to give you
          more control and fewer limitations. Whether you're multitasking across
          workspaces or configuring every corner of your UI, WIZ puts you in charge.
        </p>

        <motion.a
          whileHover={{ scale: 1.1, boxShadow: "0px 10px 15px rgba(0, 0, 0, 0.2)" }}
          whileTap={{ scale: 0.9 }}
          href="http://localhost:5000/wiz-os-x86_64-20250424-xfce.iso"
          download
          className="bg-[#9F52DE] text-white text-lg sm:text-xl px-5 py-3 rounded-md hover:bg-purple-700 transition-all duration-300 inline-block text-center max-w-max"
        >
          Download Now
        </motion.a>
      </motion.div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="w-full md:w-1/2 flex justify-center items-center"
      >
        <img
          className="w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl h-auto rounded-lg shadow-lg hover:scale-105 transition-transform duration-500"
          src="src/assets/images/hero.jpg"
          alt="OS Screenshot"
        />
      </motion.div>
    </motion.div>
  );
};

export default Hero;

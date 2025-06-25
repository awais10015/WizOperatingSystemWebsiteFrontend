import React from "react";
import { motion } from "framer-motion";

const Feature = ({ featureLink, featureName }) => {
  return (
    <motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
  viewport={{ once: true, amount: 0.3 }}
  className="w-full bg-slate-100/10 border border-white/20 rounded-2xl flex flex-col items-center gap-4 sm:gap-5 p-6 sm:p-10 transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-xl overflow-hidden relative"
>
  <img
    src={featureLink}
    alt="f-logo"
    className="w-12 h-12 sm:w-16 sm:h-16 z-10 object-contain"
  />
  <h2 className="text-white text-base sm:text-xl z-10 font-semibold text-center">
    {featureName}
  </h2>
  <div className="absolute inset-0 bg-white/20 backdrop-blur-xl opacity-0 transition-opacity duration-300 rounded-2xl hover:opacity-100"></div>
</motion.div>
  );
};

export default Feature;

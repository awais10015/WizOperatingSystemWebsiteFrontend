import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import img1 from "../assets/images/screenshot1.jpg";
import img2 from "../assets/images/screenshot2.jpg";
import img3 from "../assets/images/screenshot3.jpg";

const images = [img1, img2, img3];

const Screenshots = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="relative flex flex-col items-center justify-center w-full px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto mt-10 mb-5 gap-4">
      {/* Left Arrow - only on md+ as absolute */}
      <button
        onClick={prevSlide}
        className="hidden md:flex absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black transition-all duration-300 z-10"
      >
        <FaChevronLeft size={20} />
      </button>
  
      {/* Screenshot Image Container */}
      <div className="relative w-full max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-3xl h-64 sm:h-80 md:h-[400px] overflow-hidden rounded-lg shadow-lg">
        <AnimatePresence custom={direction}>
          <motion.img
            key={currentIndex}
            src={images[currentIndex]}
            alt={`screenshot-${currentIndex}`}
            className="absolute inset-0 w-full h-full object-cover rounded-lg"
            initial={{ opacity: 0, x: direction * 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -direction * 100 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          />
        </AnimatePresence>
      </div>
  
      {/* Controls below image on small screens: arrows + dots */}
      <div className="flex md:hidden items-center justify-center space-x-6 mt-2">
        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="bg-black/50 text-white p-2 rounded-full hover:bg-black transition-all duration-300"
        >
          <FaChevronLeft size={20} />
        </button>
  
        {/* Indicator Dots */}
        <div className="flex  space-x-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className={`w-3 h-3 rounded-full ${
                index === currentIndex ? "bg-black scale-125" : "bg-gray-400"
              } transition-all duration-300`}
            ></button>
          ))}
        </div>
  
        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          className="bg-black/50 text-white p-2 rounded-full hover:bg-black transition-all duration-300"
        >
          <FaChevronRight size={20} />
        </button>
      </div>
  
      {/* Dots below image on md+ screens */}
      <div className="hidden md:flex justify-center space-x-2 mt-2 w-full max-w-3xl">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1);
              setCurrentIndex(index);
            }}
            className={`w-3 h-3 rounded-full ${
              index === currentIndex ? "bg-black scale-125" : "bg-gray-400"
            } transition-all duration-300`}
          ></button>
        ))}
      </div>
  
      {/* On md+ screens, right arrow as absolute */}
      <button
        onClick={nextSlide}
        className="hidden md:flex absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black transition-all duration-300 z-10"
      >
        <FaChevronRight size={20} />
      </button>
    </div>
  );
  

};

export default Screenshots;

import React from "react";
import { FaGithub, FaFacebook, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className=" bg-gray-900 text-white py-6 ">
      <div className="container mx-auto text-center">
        <p className="text-sm mb-4">&copy; {new Date().getFullYear()} WIZ OS. All rights reserved.</p>
        <div className="flex justify-center space-x-6">
          <a href="#" className="hover:text-gray-400 transition">Privacy Policy</a>
          <a href="#" className="hover:text-gray-400 transition">Terms of Service</a>
          <a href="#" className="hover:text-gray-400 transition">Support</a>
        </div>
        <div className="mt-4 flex justify-center space-x-4">
          <a href="#" className="hover:text-gray-400 transition text-xl">
            <FaGithub />
          </a>
          <a href="#" className="hover:text-gray-400 transition text-xl">
            <FaFacebook />
          </a>
          <a href="#" className="hover:text-gray-400 transition text-xl">
            <FaInstagram />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  // Check login status on mount
  useEffect(() => {
    const loadUser = () => {
      const username = localStorage.getItem("username");
      if (username) {
        setUser({ username });
      } else {
        setUser(null);
      }
    };
    
  
    loadUser(); 
  
    
    const handleUserLogin = () => loadUser();
  
    window.addEventListener("userLogin", handleUserLogin);
  
    return () => {
      window.removeEventListener("userLogin", handleUserLogin);
    };
  }, []);
  

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("username");
    setUser(null);
    setDropdownOpen(false);
    navigate("/");
  };
  

  return (
    <nav className="h-20 px-8 bg-black w-full text-white flex items-center justify-between shadow-lg relative">
      {/* Logo Section */}
      <div className="flex items-center gap-4">
        <motion.img
          className="rounded-full w-15 h-15 border-2 border-gray-500 transition-transform duration-300 hover:scale-110"
          src="src/assets/images/logo.jpg"
          alt="logo"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        />
        <motion.h1
          className="text-2xl md:text-4xl font-extrabold tracking-wide text-white transition-colors duration-300 hover:text-gray-400"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          WIZ-OS
        </motion.h1>
      </div>

      {/* Navigation Links - Desktop */}
      <div className="hidden md:flex gap-8 text-lg font-semibold items-center">
        <Link to="/" className="hover:text-gray-300">Home</Link>
        <Link to="/About" className="hover:text-gray-300">About</Link>
        <Link to="/Forum" className="hover:text-gray-300">Forum</Link>

        {user ? (
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="px-4 py-2 bg-gray-800 rounded-full hover:bg-gray-700"
            >
              {user.username}
            </button>
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-32 bg-white text-black rounded shadow-md z-50">
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-200"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link
            to="/LoginSignup"
            className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full text-white font-bold hover:scale-105 shadow-md"
          >
            Login / Signup
          </Link>
        )}
      </div>

      {/* Hamburger Menu - Mobile */}
      <motion.button
        className="md:hidden text-white"
        onClick={() => setIsOpen(!isOpen)}
        whileTap={{ scale: 0.9 }}
      >
        {isOpen ? <X size={30} /> : <Menu size={30} />}
      </motion.button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute z-1 top-20 left-0 w-full bg-black text-white flex flex-col items-center gap-4 py-6 shadow-md md:hidden"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Link to="/" className="text-lg" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/About" className="text-lg" onClick={() => setIsOpen(false)}>About</Link>
            <Link to="/Forum" className="text-lg" onClick={() => setIsOpen(false)}>Forum</Link>
            {user ? (
              <button
                onClick={() => {
                  handleLogout();
                  setIsOpen(false);
                }}
                className="px-4 py-2 bg-red-500 rounded-full"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/LoginSignup"
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full text-white font-bold"
                onClick={() => setIsOpen(false)}
              >
                Login / Signup
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Header;

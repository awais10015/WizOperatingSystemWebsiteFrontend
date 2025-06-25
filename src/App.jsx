import React from "react";
import Navbar from "./components/Navbar";
import About from "./pages/About";
import Home from "./pages/Home";
import Forum from "./pages/Forum";
import TopicDetail from './pages/TopicDetail';
import LoginSignup from "./pages/LoginSignup";
import { Route, Router, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
// import { TopicDetail } from "./pages/Forum";
import Footer from "./components/Footer"

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/forum" element={<Forum />} />
        <Route path="/forum/:id" element={<TopicDetail />} />
        <Route path="/loginsignup" element={<LoginSignup />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* <Route path="/forum/:id" element={<TopicDetail />} /> */}
      </Routes>
      <Footer  />
    </>
  );
};

export default App;

import React from 'react'

const About = () => {
  return (
    <div
      className="min-h-screen bg-[url('src/assets/images/background.jpg')] bg-cover bg-center flex items-center justify-center p-4 sm:p-6 lg:p-10"
    >
      <div className="bg-gray-400 bg-opacity-90 shadow-2xl rounded-3xl p-6 sm:p-10 max-w-xl sm:max-w-3xl text-center mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
          About WIZ Operating System
        </h1>
        <p className="text-gray-700 text-base sm:text-lg mb-6 leading-relaxed px-2 sm:px-0">
          WIZ OS is a modern, fast, and secure operating system designed for efficiency and customization.
          Built with cutting-edge technology, WIZ OS ensures seamless performance for developers, creators, and everyday users.
        </p>
<div></div>
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-5">
          Key Features
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700 text-base sm:text-lg px-2 sm:px-0">
          <div className="bg-gray-300 p-4 rounded-xl shadow-md">⚡ Blazing-fast performance</div>
          <div className="bg-gray-300 p-4 rounded-xl shadow-md">🔒 Advanced security features</div>
          <div className="bg-gray-300 p-4 rounded-xl shadow-md">🎨 Fully customizable UI</div>
          <div className="bg-gray-300 p-4 rounded-xl shadow-md">🚀 Lightweight and efficient</div>
          <div className="bg-gray-300 p-4 rounded-xl shadow-md col-span-1 sm:col-span-2">
            🌍 Open-source and community-driven
          </div>
        </div>

        <p className="text-gray-800 mt-8 text-base sm:text-lg font-medium px-2 sm:px-0">
          Join our community and be a part of the next-generation OS revolution.
        </p>
      </div>
    </div>
  )
}

export default About;

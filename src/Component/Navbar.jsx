import React from "react";

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 w-full bg-blue-900 shadow-md hover:bg-blue-900/30 backdrop-blur-md z-50 transition-all duration-300">
      <nav className="max-w-[1000px] mx-auto flex justify-between items-center py-4 px-4">
        <div className="text-3xl font-bold text-white tracking-tight">
          DENTACARE
        </div>
        <div className="flex items-center">
          <ul className="flex space-x-8">
            <li>
              <a
                href="#"
                className="text-white hover:text-blue-200 hover:scale-105 transition"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-white hover:text-blue-200 hover:scale-105 transition"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-white hover:text-blue-200 hover:scale-105 transition"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-white hover:text-blue-200 hover:scale-105 transition"
              >
                Doctor
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-white hover:text-blue-200 hover:scale-105 transition"
              >
                Blog
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-white hover:text-blue-200 hover:scale-105 transition"
              >
                Contact
              </a>
            </li>
          </ul>
          <button className="ml-8 bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-500 shadow-md transition hover:-translate-x-1 transition-all duration-300">
            Book Appointment
          </button>
        </div>
      </nav>
    </header>
  );
};
export default Navbar;

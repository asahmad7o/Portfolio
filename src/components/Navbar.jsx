import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { navbarIcons } from "../utils/constants/icons";
import { navbarTexts } from "../utils/constants/text";
import { Link as ScrollLink, scroller } from "react-scroll";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { menu: MenuIcon, close: CloseIcon } = navbarIcons;
  const location = useLocation();
  const navigate = useNavigate();

  // Handle scrolling behavior for all menu items
  const handleNavClick = (sectionId) => {
    setMenuOpen(false);
    if (location.pathname !== "/") {
      // Navigate to home, then scroll
      navigate("/");
      setTimeout(() => {
        scroller.scrollTo(sectionId, {
          duration: 800,
          smooth: "easeInOutQuart",
          offset: -80,
        });
      }, 500); // Wait a moment for navigation
    } else {
      // Already on home — scroll directly
      scroller.scrollTo(sectionId, {
        duration: 800,
        smooth: "easeInOutQuart",
        offset: -80,
      });
    }
  };

  return (
    <>
      {/* Fixed Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-[#0d1117] text-white shadow-md z-50 transition-all duration-500 ease-in-out">
        <div className="flex items-center justify-between px-4 sm:px-6 md:px-10 py-3 max-w-7xl mx-auto">
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer">
            <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center font-bold text-2xl text-black rounded transform transition-transform duration-300 hover:scale-110">
              <img
                src="images/logo1.png"
                alt="Logo"
                className="w-full h-full object-contain"
                onClick={() => handleNavClick("home")}
              />
            </div>
            <span
              onClick={() => handleNavClick("home")}
              className="text-xl sm:text-2xl font-bold hover:text-yellow-500 transition-colors duration-300 cursor-pointer"
            >
              {navbarTexts.logo}
            </span>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-4 lg:space-x-10 font-semibold text-sm lg:text-lg">
            {navbarTexts.menuItems.map((item) => (
              <li
                key={item}
                onClick={() => handleNavClick(item.toLowerCase())}
                className="hover:text-yellow-500 cursor-pointer relative group transition-all duration-300"
              >
                {item}
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-yellow-500 transition-all group-hover:w-full"></span>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Icon */}
          <div
            className="md:hidden w-9 h-9 sm:w-10 sm:h-10 bg-yellow-500 flex items-center justify-center rounded cursor-pointer transform transition-transform duration-300 hover:scale-110"
            onClick={() => setMenuOpen(true)}
          >
            <MenuIcon className="text-black text-xl" />
          </div>
        </div>
      </nav>

      {/* Spacer */}
      <div className="h-20"></div>

      {/* Mobile Side Menu */}
      <div
        className={`fixed top-0 right-0 w-64 sm:w-72 h-full bg-[#0d1117] text-white shadow-lg z-50 transform transition-transform duration-500 ease-in-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-10">
          <button
            className="text-2xl font-bold hover:text-yellow-500 transition-colors duration-300"
            onClick={() => setMenuOpen(false)}
          >
            <CloseIcon className="text-yellow-500 text-2xl" />
          </button>
        </div>

       {/* Mobile Menu */}
<ul className="flex flex-col justify-center items-center mt-4 gap-6 px-6 text-base sm:text-lg font-semibold">
  {navbarTexts.menuItems.map((item) => (
    <li
      key={item}
      onClick={() => handleNavClick(item.toLowerCase())}
      className="hover:text-yellow-500 cursor-pointer transition-colors duration-300"
    >
      {item}
    </li>
  ))}
</ul>

      </div>

      {/* Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}
    </>
  );
}

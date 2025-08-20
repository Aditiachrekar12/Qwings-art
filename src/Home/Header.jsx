import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingCart, Heart, UserRound } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Gallery", path: "/gallery" },
    { name: "About", path: "/about" },
    { name: "Order", path: "/order" },
    { name: "Contact", path: "/contact" },
  ];

  useEffect(() => {
    AOS.init({
      duration: 500,
      once: true,
    });
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const handleNavClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto py-4 px-4 flex items-center justify-between">
        {/* Left: Logo and Title */}
        <Link to="/" className="flex items-center" onClick={handleNavClick}>
          <img
            src="/Images/logo2.png"
            alt="Qwings_art Logo"
            width="40"
            height="40"
            className="mr-2"
          />
          <h4 className="font-playfair text-3xl md:text-2xl text-gray-700 font-semibold">
            Qwings_art
          </h4>
        </Link>

        {/* Center: Navigation */}
        <nav className="hidden md:flex flex-grow justify-center space-x-8 font-poppins">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={handleNavClick}
              className="text-gray-700 hover:text-blue-400 transition-colors font-medium"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Right: Icons */}
        <div className="hidden md:flex items-center space-x-4 text-gray-700">
          <Link to="/cart" title="Cart">
            <ShoppingCart className="h-6 w-6 hover:text-blue-400 transition" />
          </Link>
          <Link to="/wishlist" title="Wishlist">
            <Heart className="h-6 w-6 hover:text-blue-400 transition" />
          </Link>
          <Link to="/signin" title="Sign In">
            <UserRound className="h-6 w-6 hover:text-blue-400 transition" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-gray-700 rounded-full p-2"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Slide-in Drawer Menu for Mobile */}
      {menuOpen && (
        <div
          className="fixed top-0 right-0 h-full w-3/4 bg-white shadow-lg z-40 flex flex-col items-start p-6 md:hidden"
          data-aos="fade-left"
        >
          <button
            onClick={toggleMenu}
            className="ml-auto mb-4 text-gray-700"
            aria-label="Close menu"
          >
            <X className="h-6 w-6" />
          </button>

          <nav className="flex flex-col space-y-6 font-poppins w-full">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={handleNavClick}
                className="text-gray-700 text-lg font-medium hover:text-blue-400 transition-all"
              >
                {item.name}
              </Link>
            ))}
            {/* Icons in mobile nav */}
            <div className="pt-4 flex space-x-6">
              <Link to="/cart" title="Cart">
                <ShoppingCart className="h-6 w-6 text-gray-700 hover:text-blue-400" />
              </Link>
              <Link to="/wishlist" title="Wishlist">
                <Heart className="h-6 w-6 text-gray-700 hover:text-blue-400" />
              </Link>
              <Link to="/signin" title="Sign In">
                <UserRound className="h-6 w-6 text-gray-700 hover:text-blue-400" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;

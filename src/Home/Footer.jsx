import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-beige-100 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 mb-10 text-center md:text-left">
          {/* Branding & Social */}
          <div>
            <h3 className="text-xl font-semibold mb-4 font-playfair">
              Qwings_art
            </h3>
            <p className="text-gray-600 mb-4 font-poppins">
              Bringing Flower Power to Your Life through handcrafted quilling art.
            </p>
            <div className="flex justify-center md:justify-start gap-4 pt-4">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/qwings_art_"
                aria-label="Instagram"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-slate-400 text-slate-700 hover:bg-blue-200 transition-all"
              >
                <i className="fab fa-instagram text-xl"></i>
              </a>

              {/* Email */}
              <a
                href="mailto:aditiacharekar3@gmail.com"
                aria-label="Email"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-slate-400 text-slate-700 hover:bg-blue-200 transition-all"
              >
                <i className="fas fa-envelope text-xl"></i>
              </a>

              {/* Phone */}
              <a
                href="tel:9326852690"
                aria-label="Phone"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-slate-400 text-slate-700 hover:bg-blue-200 transition-all"
              >
                <i className="fas fa-phone-alt text-xl"></i>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4 font-playfair">Quick Links</h3>
            <nav className="flex flex-col items-center md:items-start space-y-2 font-poppins">
              {["Home", "Gallery", "About", "Order", "Contact"].map((link) => (
                <Link
                  key={link}
                  to={`/${link === "Home" ? "" : link.toLowerCase()}`}
                  onClick={handleScrollTop}
                  className="text-gray-600 hover:text-blue-300 hover:underline transition-all duration-300"
                >
                  {link}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-4 font-playfair">Contact Us</h3>
            <address className="not-italic text-gray-600 leading-relaxed font-poppins text-sm md:text-base">
              <p className="mb-2">
                <strong>Email:</strong> contact@qwingsart.com
              </p>
              <p className="mb-2">
                <strong>Phone:</strong> +1 (234) 567-890
              </p>
              <p>
                <strong>Location:</strong> Mumbai, India
              </p>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-beige-200 pt-6 text-center text-gray-600 text-sm font-poppins">
          <p>&copy; 2025 Qwings_art. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

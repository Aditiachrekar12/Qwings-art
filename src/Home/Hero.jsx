import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative bg-beige-100 text-gray-800 overflow-hidden min-h-[calc(100vh-80px)] max-md:min-h-[85vh] flex items-center font-poppins">
      {/* Decorative Background Circles */}
      <div className="absolute top-5 -right-28 w-60 h-60 bg-blue-200 opacity-40 rounded-full z-0 animate-float"></div>
      <div className="absolute -bottom-28 -left-28 w-72 h-72 bg-blue-200 opacity-40 rounded-full z-0 animate-float"></div>

      {/* Content Wrapper */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12 max-md:gap-6">
        {/* Text Content */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-7xl font-bold leading-tight mb-4 font-playfair max-md:text-3xl max-md:leading-snug">
            Bringing Flower <br />
            Power to Your Life
          </h1>
          <p className="mb-8 text-lg text-gray-500 max-md:text-base">
            Handcrafted quilling art that transforms paper <br className="max-md:hidden" />
            into beautiful, intricate designs for your home and <br className="max-md:hidden" />
            personal style.
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <Link
              to="/gallery"
              className="bg-blue-300 text-white px-6 py-3 rounded-full font-semibold shadow-md transition-all duration-300 hover:bg-blue-400 hover:-translate-y-1 hover:shadow-lg"
            >
              Explore Gallery
            </Link>
            <Link
              to="/order"
              className="rounded-full px-6 py-3 bg-beige-100 text-gray-700 font-semibold transition-all duration-300 shadow-md hover:-translate-y-1 hover:shadow-lg"
            >
              Order Now
            </Link>
          </div>
        </div>

        {/* Hero Image */}
        <div className="flex-1 flex items-center justify-center max-md:w-full">
          <div className="aspect-square rounded-full overflow-hidden shadow-xl bg-blue-300 w-[85%] max-w-8xl max-md:w-3/4 max-md:max-w-sm">
            <img
              src="/Images/QuilledP2.jpg"
              alt="Featured Quilling Art"
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

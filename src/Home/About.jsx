import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-10 md:gap-12">
        
        {/* Image Section */}
        <div className="w-full md:w-1/2">
          <div className="rounded-lg overflow-hidden shadow-lg bg-blue-50">
            <img
              src="/Images/Artist_1.jpg"
              alt="Artist Portrait"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        {/* Text Section */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 font-playfair text-gray-800">
            About Qwings_art
          </h2>
          <p className="mb-3 sm:mb-4 font-poppins text-sm sm:text-base text-gray-700">
            Welcome to Qwings_art, where paper comes to life through the ancient art of
            quilling. Each piece is meticulously handcrafted with love and attention to detail,
            creating unique works of art that bring joy and beauty to your space.
          </p>
          <p className="mb-5 sm:mb-6 font-poppins text-sm sm:text-base text-gray-700">
            Our mission is to share the delicate beauty of paper quilling with the world,
            creating pieces that inspire and delight.
          </p>
          <Link
            to="/about"
            className="inline-block rounded-full px-5 py-2.5 sm:px-6 sm:py-3 bg-beige-100 text-[#333] font-medium shadow-md hover:bg-beige-200 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
          >
            Learn More About Us
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;

import React from "react";
import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="bg-blue-100 py-16 text-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4 font-playfair leading-snug">
          Ready to Add Some Flower Power to Your Life?
        </h2>
        <p className="mb-6 text-base sm:text-lg font-poppins text-gray-700">
          Whether you're looking for a unique piece of art, a special gift, or
          custom jewelry, we'd love to create something beautiful just for you.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link
            to="/gallery"
            className="px-6 py-3 bg-blue-300 text-white font-medium rounded-full shadow-md hover:bg-blue-200 transition duration-300 font-poppins text-sm sm:text-base"
          >
            Explore Gallery
          </Link>
          <Link
            to="/order"
            className="inline-block rounded-full px-5 py-2.5 sm:px-6 sm:py-3 bg-beige-100 text-[#333] font-semibold shadow-md hover:bg-beige-200 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
          >
            Place Custom Order
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTA;

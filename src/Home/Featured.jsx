import React from "react";
import Slider from "react-slick";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard"; // Adjust path if different

const featuredProducts = [
  {
    id: 1,
    title: "Framed Art",
    description: "Beautiful framed quilling art pieces for your home.",
    price: 650.0,
    image: "Images/Quilled R.jpg",
  },
  {
    id: 2,
    title: "Earrings",
    description: "Lightweight and colorful quilled earrings.",
    price: 50.0,
    image: "Images/Earrings.jpg",
  },
  {
    id: 3,
    title: "Envelopes",
    description: "Envelopes for special occasions.",
    price: 70.0,
    image: "Images/Envelope.jpg",
  },
  {
    id: 4,
    title: "Gift Boxes",
    description: "Custom gift boxes for special presents.",
    price: 1500.0,
    image: "Images/Gift Box.jpg",
  },
];

const Featured = () => {
  const settings = {
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 3,
    slidesToScroll: 1,
    dots: false,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <section className="bg-white py-14 px-4 sm:px-6 lg:px-8" id="featured" data-aos="fade-up">
      <div className="max-w-7xl mx-auto text-center">
        <h2
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2 font-playfair"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Featured Creations
        </h2>
        <p
          className="text-sm sm:text-base text-gray-600 mb-8 font-poppins max-w-xl mx-auto"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Discover our most popular handcrafted quilling art pieces, each one unique and made with love.
        </p>

        {/* Slick Carousel */}
        <div data-aos="zoom-in" data-aos-delay="300">
          <Slider {...settings} className="mb-8">
            {featuredProducts.map((product) => (
              <div key={product.id} className="px-2">
                <ProductCard product={product} />
              </div>
            ))}
          </Slider>
        </div>

        {/* View All Button */}
        <div className="mt-8" data-aos="fade-up" data-aos-delay="400">
          <Link
            to="/gallery"
            className="px-6 py-3 bg-blue-300 text-white font-medium rounded-full shadow-md hover:bg-blue-200 transition duration-300 font-poppins text-sm sm:text-base"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Featured;

// src/Home/ProductCard.jsx

import React from "react";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const handleOrderClick = () => {
    navigate("/orderpage", { state: { product } });
  };

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col justify-between h-full">
      <div className="w-full h-64 overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="object-cover w-full h-full"
        />
      </div>
      <div className="p-4 flex flex-col flex-grow justify-between text-center">
        <div>
          <h3 className="text-lg font-semibold font-playfair mb-1">
            {product.title}
          </h3>
          <p className="text-gray-600 text-sm mb-2 font-poppins">
            {product.description}
          </p>
          <p className="font-semibold text-gray-800 font-poppins">
            ₹{product.price.toFixed(2)}
          </p>
        </div>
        <div className="mt-4">
          <button
            onClick={handleOrderClick}
            className="mt-auto bg-blue-300 hover:bg-blue-400 text-white font-semibold py-2 px-4 rounded-full transition duration-300 font-poppins"
          >
            Order Similar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

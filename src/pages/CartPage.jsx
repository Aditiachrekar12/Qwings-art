import React, { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";

const CartPage = () => {
  // Dummy cart items
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      image: "/Images/sample1.jpg",
      title: "Quilling Frame - Floral",
      description: "A beautiful floral quilled frame",
      price: 350,
    },
    {
      id: 2,
      image: "/Images/sample2.jpg",
      title: "Custom Letter Art - M",
      description: "Customized letter 'M' frame",
      price: 420,
    },
  ]);

  const handleRemoveItem = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
  };

  const isEmpty = cartItems.length === 0;

  return (
    <div className="min-h-screen bg-beige-50 text-gray-600 p-6">
      <h1 className="text-3xl font-semibold mb-6 flex items-center gap-3 font-playfair">
        <FaShoppingCart className="text-gray-800" /> Your Cart
      </h1>

      {isEmpty ? (
        <div className="flex flex-col items-center justify-center mt-10">
          <img
            src="/Images/emptycart.jpg"
            alt="Empty Cart"
            className="w-36 h-36 mb-4"
          />
          <p className="text-xl font-medium text-gray-600 font-poppins">
            Your cart is currently empty.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-white rounded-2xl shadow-md p-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 object-cover rounded-xl"
                />
                <div>
                  <h2 className="text-lg font-semibold">{item.title}</h2>
                  <p className="text-sm text-gray-500">{item.description}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-medium text-blue-600">
                  ₹{item.price}
                </p>
                <button
                  onClick={() => handleRemoveItem(item.id)}
                  className="mt-2 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-100"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="text-right mt-6">
            <button className="bg-blue-600 text-white hover:bg-blue-700 rounded-xl px-6 py-2">
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;

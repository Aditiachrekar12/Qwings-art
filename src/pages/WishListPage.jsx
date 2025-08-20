import React, { useState } from "react";
import { FaHeart } from "react-icons/fa";

const WishlistPage = () => {
  // Dummy wishlist items (you can fetch from backend later)
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      image: "/Images/sample3.jpg",
      title: "Quilled Flower Bouquet",
      description: "Elegant handmade quilled flower bouquet",
      price: 550,
    },
    {
      id: 2,
      image: "/Images/sample4.jpg",
      title: "Custom Letter Art - A",
      description: "Customized letter 'A' frame with floral design",
      price: 480,
    },
  ]);

  const handleRemoveFromWishlist = (id) => {
    const updatedWishlist = wishlistItems.filter((item) => item.id !== id);
    setWishlistItems(updatedWishlist);
  };

  const isEmpty = wishlistItems.length === 0;

  return (
    <div className="min-h-screen bg-beige-50 text-gray-600 p-6">
      <h1 className="text-3xl font-semibold mb-6 flex items-center gap-3">
        <FaHeart className="text-red-500" /> Your Wishlist
      </h1>

      {isEmpty ? (
        <div className="flex flex-col items-center justify-center mt-10">
          <img
            src="/Images/Empty Wishlist.png"
            alt="Empty Wishlist"
            className="w-40 h-40 mb-4"
          />
          <p className="text-xl font-medium text-gray-600">
            Your wishlist is empty.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {wishlistItems.map((item) => (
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
                  onClick={() => handleRemoveFromWishlist(item.id)}
                  className="mt-2 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-100"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;

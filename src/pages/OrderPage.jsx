// src/pages/OrderPage.jsx
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Swal from "sweetalert2";
import "animate.css";

const OrderPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state?.product;

  useEffect(() => {
    if (!product) {
      navigate("/gallery"); // Redirect if no product data
    }
  }, [product, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    Swal.fire({
      title: "Order Confirmed!",
      text: "Thank you for your order.",
      icon: "success",
      confirmButtonText: "OK",
      confirmButtonColor: "#3085d6",
      backdrop: true,
      showClass: {
        popup: "animate__animated animate__fadeInDown",
      },
      hideClass: {
        popup: "animate__animated animate__fadeOutUp",
      },
    }).then(() => {
      // Optional: reset form or navigate elsewhere
      // e.target.reset();
      // navigate("/"); // if you want to redirect after confirmation
    });
  };

  return (
    <section className="min-h-screen p-4 bg-gradient-to-b from-blue-50 to-white">
      <h1 className="text-3xl font-bold mb-4 text-center font-playfair">
        Confirm Your Order
      </h1>

      {product && (
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-6 flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <img
              src={product.image}
              alt={product.title}
              className="rounded-xl w-full object-cover max-h-96"
            />
          </div>

          <div className="flex-1 space-y-4">
            <h2 className="text-2xl font-semibold font-playfair">
              {product.title}
            </h2>
            <p className="text-gray-600 font-poppins">{product.description}</p>
            <p className="text-lg font-medium text-gray-900 font-poppins">
              Price: ₹{product.price}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full p-2 border rounded-md"
                required
              />
              <input
                type="text"
                placeholder="Shipping Address"
                className="w-full p-2 border rounded-md"
                required
              />
              <input
                type="tel"
                placeholder="Contact Number"
                className="w-full p-2 border rounded-md"
                required
              />
              <select className="w-full p-2 border rounded-md" required>
                <option value="">Select Payment Method</option>
                <option value="upi">UPI</option>
                <option value="cod">Cash on Delivery</option>
                <option value="card">Credit/Debit Card</option>
              </select>
              <button
                type="submit"
                className="w-full bg-blue-400 hover:bg-blue-700 text-white p-2 rounded-lg transition font-medium"
              >
                Confirm Order
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default OrderPage;

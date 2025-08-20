import React, { useState } from "react";
import { CheckCircle } from "lucide-react";

export default function Order() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    productType: "",
    customInstructions: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      productType: "",
      customInstructions: "",
    });
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  return (
    <>
      <section className="bg-beige-50 py-12">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-playfair text-gray-800">Place an Order</h1>
          <p className="text-gray-600 max-w-2xl font-poppins">
            Fill out the form below to request a custom order or inquire about our products.
          </p>
        </div>
      </section>

      <section className="bg-beige-50 py-12 md:py-16">
     <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold mb-6 font-playfair">Custom Order Form</h2>

              {isSubmitted && (
                <div className="mb-6 p-4 bg-green-100 text-green-800 rounded-lg flex items-center">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  <p>Thank you! Your order request has been submitted. We'll contact you soon.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-300 focus:border-blue-300 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-300 focus:border-blue-300 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-300 focus:border-blue-300 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="productType" className="block text-gray-700 font-medium mb-2">Type of Product *</label>
                  <select
                    id="productType"
                    name="productType"
                    value={formData.productType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-300 focus:border-blue-300 outline-none transition-colors"
                  >
                    <option value="">Select a product type</option>
                    <option value="framed-art">Framed Art</option>
                    <option value="earrings">Earrings</option>
                    <option value="cards">Cards</option>
                    <option value="gift-boxes">Gift Boxes</option>
                    <option value="other">Other (specify in instructions)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="customInstructions" className="block text-gray-700 font-medium mb-2">
                    Custom Instructions *
                  </label>
                  <textarea
                    id="customInstructions"
                    name="customInstructions"
                    value={formData.customInstructions}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-300 focus:border-blue-300 outline-none transition-colors"
                    placeholder="Please describe what you're looking for, including colors, size, occasion, etc."
                  ></textarea>
                </div>

                <button
  type="submit"
  className="w-full md:w-auto px-6 py-3 font-poppins bg-blue-300 text-white rounded-full shadow hover:bg-blue-600 transition duration-300 font-semibold"
>
  Submit Order Request
</button>

              </form>
            </div>

            {/* How it works + FAQ */}
            <div>
              <h2 className="text-2xl font-bold mb-6 font-playfair">How It Works</h2>

              <div className="space-y-8">
                {[...Array(4)].map((_, index) => (
                  <div className="flex items-start" key={index}>
                    <div className="flex-shrink-0 bg-blue-100 rounded-full w-10 h-10 flex items-center justify-center mr-4">
                      <span className="font-bold text-blue-300">{index + 1}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2 font-playfair">
                        {["Submit Your Request", "Receive a Quote", "Approve Design", "Creation & Delivery"][index]}
                      </h3>
                      <p className="text-gray-600 font-poppins">
                        {
                          [
                            "Fill out the form with your details and what you're looking for. Be as specific as possible about colors, size, and design preferences.",
                            "We'll review your request and contact you within 1-2 business days with pricing and timeline information.",
                            "Once you approve the quote, we'll send you a design concept for your feedback before starting work.",
                            "We'll create your custom piece with care and attention to detail, then ship it to you securely packaged."
                          ][index]
                        }
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-beige-50 rounded-lg">
                <h3 className="font-semibold text-lg mb-4 font-playfair">Frequently Asked Questions</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-1 font-playfair">How long does a custom order take?</h4>
                    <p className="text-gray-600 text-sm font-poppins">Depending on complexity, most orders take 1–3 weeks to complete after design approval.</p>
                  </div>
                
                  <div>
                    <h4 className="font-medium mb-1 font-playfair">Can I request specific colors?</h4>
                    <p className="text-gray-600 text-sm font-poppins">We have a wide range of colors available and can match your preferences.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

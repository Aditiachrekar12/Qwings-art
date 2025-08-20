import React, { useState } from "react";
import { Mail, Phone, MapPin, Instagram, Facebook, CheckCircle } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix default icon issue for Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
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
      subject: "",
      message: "",
    });

    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  const position = [18.9970187, 72.8271064]; // Update as needed

  return (
    <>
      {/* Header */}
      <section className="bg-beige-50 py-12">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-playfair text-gray-800">Contact Us</h1>
          <p className="text-gray-600 max-w-2xl mx-auto font-poppins">
            Have questions or want to get in touch? We'd love to hear from you!
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold mb-6 font-playfair">Send Us a Message</h2>

              {isSubmitted && (
                <div className="mb-6 p-4 bg-green-100 text-green-800 rounded-lg flex items-center font-poppins">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  <p>Thank you! Your message has been sent.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6 font-poppins">
                {["name", "email", "subject"].map((field) => (
                  <div key={field}>
                    <label htmlFor={field} className="block text-gray-700 font-medium mb-2">
                      {field.charAt(0).toUpperCase() + field.slice(1)} *
                    </label>
                    <input
                      type={field === "email" ? "email" : "text"}
                      id={field}
                      name={field}
                      value={formData[field]}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-300 focus:border-blue-300 outline-none transition-colors"
                    />
                  </div>
                ))}

                <div>
                  <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-300 focus:border-blue-300 outline-none transition-colors"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="bg-blue-300 hover:bg-blue-200 text-white font-semibold px-6 py-2 rounded-full transition duration-300"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold mb-6 font-playfair">Contact Information</h2>

              <div className="space-y-6 mb-8 font-poppins">
                <div className="flex items-start">
                  <Mail className="h-5 w-5 text-blue-300 mt-1 mr-3" />
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <p className="text-gray-600">contact@qwingsart.com</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="h-5 w-5 text-blue-300 mt-1 mr-3" />
                  <div>
                    <h3 className="font-semibold mb-1">Phone</h3>
                    <p className="text-gray-600">+1 (234) 567-890</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <MapPin className="h-5 w-5 text-blue-300 mt-1 mr-3" />
                  <div>
                    <h3 className="font-semibold mb-1">Location</h3>
                    <p className="text-gray-600">Mumbai, India</p>
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-semibold mb-4 font-playfair">Follow Us</h3>
              <div className="flex space-x-4 mb-8">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="bg-blue-50 hover:bg-blue-100 transition-colors p-3 rounded-full">
                  <Instagram className="h-5 w-5 text-gray-700" />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="bg-blue-50 hover:bg-blue-100 transition-colors p-3 rounded-full">
                  <Facebook className="h-5 w-5 text-gray-700" />
                </a>
              </div>

              <div className="bg-beige-50 p-6 rounded-lg">
                <h3 className="font-semibold text-lg mb-4">Business Hours</h3>
                <div className="space-y-2 text-gray-600 font-poppins">
                  <div className="flex justify-between">
                    <span>Monday - Friday:</span>
                    <span>9:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday:</span>
                    <span>10:00 AM - 3:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday:</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Leaflet Map Section */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6 font-playfair">Find Us</h2>
            <div className="w-full h-96 rounded-lg overflow-hidden shadow-md">
              <MapContainer center={position} zoom={13} scrollWheelZoom={false} style={{ height: "100%", width: "100%" }}>
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={position}>
                  <Popup>
                    Qwings_art Studio <br /> Mumbai, India
                  </Popup>
                </Marker>
              </MapContainer>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

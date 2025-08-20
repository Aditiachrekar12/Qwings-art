import React, { useRef, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Filter, ArrowLeft, ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import ProductCard from "../Home/ProductCard";

const products = [
  {
    id: 1,
    title: "Floral Frame Art",
    category: "frames",
    price: 650.0,
    image: "/Images/QuilledM.jpg",
    description: "Beautiful framed quilling art with floral design.",
  },
  {
    id: 2,
    title: "White Earrings",
    category: "earrings",
    price: 50.0,
    image: "/Images/Earrings2.jpg",
    description: "Lightweight quilled earrings.",
  },
  {
    id: 3,
    title: "Framed Art",
    category: "frames",
    price: 650.0,
    image: "/Images/Quilled R.jpg",
    description: "Beautiful framed quilling art pieces for your home.",
  },
  {
    id: 4,
    title: "Earrings",
    category: "earrings",
    price: 50.0,
    image: "/Images/Earrings.jpg",
    description: "Lightweight and colorful quilled earrings.",
  },
  {
    id: 5,
    title: "Envelopes",
    category: "cards",
    price: 70.0,
    image: "/Images/Envelope.jpg",
    description: "Envelopes for special occasions.",
  },
  {
    id: 6,
    title: "Gift Boxes",
    category: "gift boxes",
    price: 1500.0,
    image: "/Images/Gift Box.jpg",
    description: "Custom gift boxes for special presents.",
  },
];

const Gallery = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState("All Items");
  const [showAll, setShowAll] = useState(false);

  const categories = ["All Items", "Frames", "Earrings", "Cards", "Gift Boxes"];

  const filteredProducts = useMemo(() => {
    const filtered =
      activeCategory === "All Items"
        ? products
        : products.filter(
            (product) => product.category === activeCategory.toLowerCase()
          );
    return showAll ? filtered : filtered.slice(0, 4);
  }, [activeCategory, showAll]);

  return (
    <>
      {/* Hero Section */}
      <section className="bg-beige-100 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 font-playfair">
            Our Gallery
          </h1>
          <p className="text-gray-600 max-w-2xl mb-8 font-poppins">
            Browse our collection of handcrafted quilling art pieces. Each item
            is unique and made with love and attention to detail.
          </p>
        </div>
      </section>

      {/* Filter + Carousel Section */}
      <section className="py-12 bg-beige-50">
        <div className="max-w-7xl mx-auto px-4">
          {/* Filter */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="h-5 w-5 text-gray-600" />
              <h2 className="text-xl font-semibold font-playfair">
                Filter by Category
              </h2>
            </div>
            <div className="flex flex-wrap gap-2 font-poppins font-medium">
              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    setActiveCategory(item);
                    setShowAll(false); // reset when category changes
                  }}
                  className={`px-4 py-2 rounded-full text-sm transition ${
                    activeCategory === item
                      ? "bg-blue-300 text-white"
                      : "bg-beige-100 text-gray-700 hover:bg-blue-300 hover:text-white"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Carousel */}
          <div className="relative">
            <button
              ref={prevRef}
              className="absolute z-10 left-0 top-1/2 transform -translate-y-1/2 bg-white shadow p-2 rounded-full border hover:bg-blue-100"
            >
              <ArrowLeft />
            </button>
            <button
              ref={nextRef}
              className="absolute z-10 right-0 top-1/2 transform -translate-y-1/2 bg-white shadow p-2 rounded-full border hover:bg-blue-100"
            >
              <ArrowRight />
            </button>

           <Swiper
  modules={[Navigation, Autoplay]}
  spaceBetween={20}
  slidesPerView={1}
  loop={true} // ✅ Enables infinite loop
  autoplay={{
    delay: 3000,
    disableOnInteraction: false,
  }}
  breakpoints={{
    640: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  }}
  onInit={(swiper) => {
    swiper.params.navigation.prevEl = prevRef.current;
    swiper.params.navigation.nextEl = nextRef.current;
    swiper.navigation.init();
    swiper.navigation.update();
  }}
  className="pt-10"
>
  {filteredProducts.map((product) => (
    <SwiperSlide key={product.id}>
      <ProductCard product={product} />
    </SwiperSlide>
  ))}
</Swiper>
            {/* View All Button */}
            <div className="flex justify-center mt-8">
              <button
                onClick={() => setShowAll(!showAll)}
                className="px-6 py-3 bg-blue-300 text-white font-medium rounded-full shadow-md hover:bg-blue-200 transition duration-300 font-poppins"
              >
                {showAll ? "Show Less" : "View All Products"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 font-playfair">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-gray-700 max-w-2xl mx-auto mb-8 font-poppins">
            We'd love to create a custom piece just for you. Get in touch to
            discuss your ideas!
          </p>
          <Link
            to="/order"
            className="inline-block bg-blue-300 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-400 transition"
          >
            Request Custom Order
          </Link>
        </div>
      </section>
    </>
  );
};

export default Gallery;

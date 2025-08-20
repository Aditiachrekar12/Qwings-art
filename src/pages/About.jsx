import React from "react";
import { Link } from "react-router-dom";

const AboutQA = () => {
  return (
    <>
      <section className="bg-beige-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-playfair text-gray-800">About Qwings_art</h1>
          <p className="text-gray-600 max-w-2xl font-poppins">
            Learn about our story, our passion for quilling, and the artist behind the creations.
          </p>
        </div>
      </section>

      {/* Artist Story Section */}
      <section className="py-12 md:py-16">
        <div className="container-custom px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative w-full aspect-square rounded-lg overflow-hidden shadow-lg">
                <img
                  src="/Images/logo2.png"
                  alt="Artist Portrait"
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-lg bg-blue-100 -z-10"></div>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6 font-playfair">Our Story</h2>
              <p className="text-gray-600 mb-4 font-poppins">
                Qwings_art was born from a passion for creating beautiful things by hand. What started as a hobby
                quickly grew into something more as friends and family began requesting custom pieces for their homes
                and special occasions.
              </p>
              <p className="text-gray-600 mb-4 font-poppins">
                The name "Qwings_art" combines "quilling" with "wings" – representing how this art form allows paper to
                take flight in new and beautiful ways, transforming simple strips into intricate designs that seem to
                have a life of their own.
              </p>
              <p className="text-gray-600 font-poppins">
                 Today, Qwings_art continues to grow, bringing the joy of handcrafted quilling art to people around the
                world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What is Quilling Section */}
      <section className="py-12 md:py-16 bg-beige-50">
        <div className="container-custom px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 font-playfair">What is Quilling?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto font-poppins">
              A brief introduction to the ancient art form that inspires our creations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Repeat this for each card */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-4 font-playfair">Ancient Origins</h3>
              <p className="text-gray-600 font-poppins">
                Quilling, also known as paper filigree, is an art form that dates back to the Renaissance, when nuns and
                monks would use gold-gilded paper remnants from book decorations to adorn religious items.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-4 font-playfair">The Technique</h3>
              <p className="text-gray-600 font-poppins">
               The art involves rolling, shaping, and gluing thin strips of paper to create decorative designs. The
                paper is rolled around a quill (hence the name), shaped, and then glued in place to form intricate
                patterns.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-4 font-playfair">Modern Revival</h3>
              <p className="text-gray-600 font-poppins">
                Today, quilling has experienced a revival as a craft form, with artists around the world creating
                everything from greeting cards to jewelry to wall art using this delicate and beautiful technique.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-12 md:py-16 bg-blue-100">
        <div className="container-custom px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 font-playfair">Our Vision</h2>
              <p className="text-gray-700 mb-4 font-poppins">
                At Qwings_art, we believe in the power of handmade creations to bring joy and beauty to everyday life.
                Our vision is to share the art of quilling with the world, creating pieces that inspire and delight.
              </p>
              <ul className="list-disc pl-5 mb-6 text-gray-700 space-y-2 font-medium">
                <li>Creating high-quality, handcrafted pieces</li>
                <li>Using sustainable materials whenever possible</li>
                <li>Providing personalized service</li>
                <li>Innovating and expanding our artistic techniques</li>
              </ul>
              <Link to="/contact" className="inline-block bg-blue-300 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-400 transition">
                Get in Touch
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 object-contain">
              <img src="/Images/vision2.jpg" className="rounded-lg shadow-md" alt="Vision 1" />
              <img src="/Images/vision1.jpg" className="rounded-lg shadow-md mt-8" alt="Vision 2" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutQA;

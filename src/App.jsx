import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Header from './Home/Header';
import Hero from './Home/Hero';
import About from './Home/About';
import Featured from './Home/Featured';
import CTA from './Home/CTA';
import Footer from './Home/Footer';
import Gallery from './pages/Gallery'; 
import AboutQA from './pages/About';
import Order from './pages/Order';
import Contact from './pages/Contact';
import ScrollToTop from './Home/ScrollToTop';
import OrderPage from './pages/OrderPage';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishListPage'
function App() {
  return (
    <Router>
      <ScrollToTop /> {/* ✅ Scroll to top on route change */}
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <About />
              <Featured />
              <CTA />
            </>
          }
        />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/about" element={<AboutQA />} />
        <Route path="/order" element={<Order />} />
        <Route path="/orderpage" element={<OrderPage />} />
        <Route path="/cart" element={<CartPage/>}/>
        <Route path="/contact" element={<Contact />} />
        <Route path="/wishlist" element={<WishlistPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}
export default App;

import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
// import ProductModal from "./components/ProductModal";
import CartModal from "./components/CartModal";

function App() {
  // const [selectedCourse, setSelectedCourse] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleCourseClick = (course) => {
    setSelectedCourse(course);
  };

  const handleCloseModal = () => {
    setSelectedCourse(null);
  };

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  return (
    <div className="app-container">
      <Navbar onCartClick={toggleCart} />
      <main>
        <div className="hero-section course-hero">
          <h1>Master the Modern Web</h1>
          <p>
            Learn HTML, CSS, JavaScript, React, and Node.js with high-quality
            video courses.
          </p>
          <div className="hero-stats">
            <span>⭐ 4.9/5 Rating</span>
            <span>👥 10k+ Students</span>
            <span>📹 500+ Hours</span>
          </div>
        </div>
        <ProductList onProductClick={handleCourseClick} />
      </main>
      {/* <ProductModal product={selectedCourse} onClose={handleCloseModal} /> */}
      <CartModal isOpen={isCartOpen} onClose={toggleCart} />
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h2>TechAcademy</h2>
            <p>Empowering developers worldwide.</p>
          </div>
          <div className="footer-links">
            <span>All Courses</span>
            <span>Become Instructor</span>
            <span>Business Solutions</span>
            <span>Help Center</span>
          </div>
          <p className="copyright">
            &copy; 2026 TechAcademy. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

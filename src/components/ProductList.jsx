import ProductCard from "./ProductCard";
import "./ProductList.css";
import { courses } from "../data/coursesData";

const ProductList = ({ onProductClick, onAddToCart }) => {
  return (
    <div className="product-list-container">
      <div className="list-header">
        <h2>Advance Your Career</h2>
        <p>Master HTML, CSS, JavaScript, React, and Node.js with industry experts</p>
      </div>
      <div className="product-grid">
        {courses.map((course) => (
          <ProductCard 
            key={course.id} 
            product={course} 
            onClick={onProductClick} 
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;

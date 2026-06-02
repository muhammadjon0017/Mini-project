import "./ProductCard.css";

const ProductCard = ({ product, onClick, onAddToCart }) => {
  return (
    <div className="product-card" onClick={() => onClick(product)}>
      <div className="product-image-wrapper">
        <img src={product.image} alt={product.name} className="course-image-img" />
        <div className="card-overlay">
          <span>Course Details</span>
        </div>
      </div>
      <div className="product-info">
        <span className="level-label">{product.level}</span>
        <h3>{product.name}</h3>
        <p className="instructor-name">{product.instructor}</p>
        <div className="card-footer">
          <p className="product-price">${product.price}</p>
          <div className="rating">⭐⭐⭐⭐⭐</div>
        </div>
        <button 
          className="enroll-btn add-to-cart-btn" 
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

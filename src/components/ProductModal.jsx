import "./ProductModal.css";

const ProductModal = ({ product, onClose }) => {
  if (!product) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>&times;</button>
        
        <div className="modal-header-img">
          <img src={product.image} alt={product.name} />
          <div className="image-overlay">
            <span className="modal-badge">{product.level}</span>
          </div>
        </div>

        <div className="modal-body">
          <div className="modal-main-info">
            <h2 className="modal-title">{product.name}</h2>
            <p className="modal-instructor">Masterclass by <strong>{product.instructor}</strong></p>
            
            <div className="modal-meta">
              <div className="meta-item">
                <span className="meta-icon">⏱️</span>
                <span>24 Hours Content</span>
              </div>
              <div className="meta-item">
                <span className="meta-icon">📚</span>
                <span>12 Modules</span>
              </div>
              <div className="meta-item">
                <span className="meta-icon">🏆</span>
                <span>Certificate</span>
              </div>
            </div>

            <div className="modal-description-section">
              <h3>About this course</h3>
              <p>{product.description}</p>
            </div>
          </div>

          <div className="modal-sidebar">
            <div className="price-card">
              <span className="price-label">Course Price</span>
              <h2 className="modal-price">${product.price}</h2>
              <button className="modal-enroll-btn">Enroll Now</button>
              <p className="guarantee">30-Day Money-Back Guarantee</p>
            </div>
            
            <div className="curriculum-preview">
              <h3>What you'll get:</h3>
              <ul>
                <li>Full lifetime access</li>
                <li>Access on mobile and TV</li>
                <li>Assignments & Quizzes</li>
                <li>Direct Q&A with Instructor</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;

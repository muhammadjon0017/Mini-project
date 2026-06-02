import "./CartModal.css";

const CartModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-content" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Your Learning Cart</h2>
          <button className="close-cart" onClick={onClose}>
            &times;
          </button>
        </div>

        {/* <div className="cart-items">
          {cartItems.map((item, index) => (
            <div key={`${item.id}-${index}`} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-img" />
              <div className="cart-item-info">
                <h4>{item.name}</h4>
                <p className="cart-item-instructor">{item.instructor}</p>
                <p className="cart-item-price">${item.price}</p>
              </div>
              <button className="remove-item" onClick={() => onRemove(index)}>
                🗑️
              </button>
            </div>
          ))}
        </div> */}

        {/* {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="total-section">
              <span>Total:</span>
              <span className="total-amount">${0}</span>
            </div>
            <button
              className="checkout-btn"
              onClick={() => alert("Proceeding to checkout...")}
            >
              Checkout Now
            </button>
          </div>
        )} */}
      </div>
    </div>
  );
};

export default CartModal;

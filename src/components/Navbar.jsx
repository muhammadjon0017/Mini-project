import "./Navbar.css";

const Navbar = ({ onCartClick }) => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">🎓 TechAcademy</div>
      <ul className="navbar-links">
        <li>Courses</li>
        <li>Learning Path</li>
        <li>Instructors</li>
        <li className="cart-link" onClick={onCartClick}>
          Cart <span className="cart-badge">{0}</span>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;

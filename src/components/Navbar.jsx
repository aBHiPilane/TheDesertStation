import { Link } from "react-router-dom";

function Navbar({ cart }) {
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <span className="brand-mark">DS</span>
        <div>
          <p className="brand-title">The Desert Station</p>
          <p className="brand-tag">Wholesome bakery and snacks</p>
        </div>
      </Link>

      <div className="nav-links">
        <a href="#shop">Shop</a>
        <a href="#categories">By Type</a>
        <a href="#testimonials">Reviews</a>
        <Link to="/cart" className="cart-chip">
          Cart ({itemCount})
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
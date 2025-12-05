import { Link, NavLink } from "react-router-dom";
import CartWidget from "./CartWidget";
import { useCart } from "../context/CartContext";

function NavBar() {
  const { getTotalItems } = useCart();

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px",
        background: "#222",
        color: "white",
      }}
    >
      <Link to="/" style={{ color: "white", textDecoration: "none" }}>
        <h2>Tienda React</h2>
      </Link>

      <ul style={{ display: "flex", gap: "20px", listStyle: "none" }}>
        <li>
          <NavLink to="/category/smartphones" style={{ color: "white" }}>
            Smartphones
          </NavLink>
        </li>
        <li>
          <NavLink to="/category/laptops" style={{ color: "white" }}>
            Laptops
          </NavLink>
        </li>
      </ul>

      
      <Link to="/cart" style={{ textDecoration: "none", color: "white" }}>
        <CartWidget count={getTotalItems()} />
      </Link>
    </nav>
  );
}

export default NavBar;


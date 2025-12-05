import { useCart } from "../context/CartContext";

function CartWidget({ count }) {
  return (
    <div style={{ color: "white", fontSize: "20px" }}>
      🛒 {count}
    </div>
  );
}

export default CartWidget;

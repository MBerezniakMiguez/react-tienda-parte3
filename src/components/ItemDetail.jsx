import ItemCount from "./ItemCount";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ItemDetail({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div style={{ maxWidth: "500px" }}>
      <img src={product.image} alt={product.title} style={{ width:"100%" }} />

      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <h3>${product.price}</h3>

      <ItemCount stock={product.stock} onAdd={(qty) => addToCart(product, qty)} />
    </div>
  );
}

export default ItemDetail;

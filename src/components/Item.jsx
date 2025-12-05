import { Link } from "react-router-dom";

function Item({ product }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "10px",
      width: "250px",
      borderRadius: "8px"
    }}>
      <img src={product.image} alt={product.title} style={{ width:"100%" }} />
      <h3>{product.title}</h3>
      <p>${product.price}</p>

      <Link to={`/item/${product.id}`}>
        Ver detalle
      </Link>
    </div>
  );
}

export default Item;

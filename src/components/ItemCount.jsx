import { useState } from "react";

function ItemCount({ stock, onAdd }) {
  const [count, setCount] = useState(1);

  return (
    <div>
      <button onClick={() => setCount(count > 1 ? count - 1 : 1)}>-</button>
      <span style={{ margin: "0 10px" }}>{count}</span>
      <button onClick={() => setCount(count < stock ? count + 1 : stock)}>+</button>

      <br /><br />
      <button onClick={() => onAdd(count)}>
        Agregar al carrito
      </button>
    </div>
  );
}

export default ItemCount;

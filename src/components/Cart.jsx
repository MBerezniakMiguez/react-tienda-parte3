import React from "react";
import { useCart } from "../context/CartContext";
import CheckoutForm from "./CheckoutForm";

export default function Cart() {
  const { cart, removeItem, clearCart, getTotalPrice } = useCart();

  if (!cart.length)
    return (
      <div style={{ textAlign: "center", marginTop: 50 }}>
        <h2>Tu carrito está vacío</h2>
      </div>
    );

  return (
    <div className="container" style={{ marginTop: 20 }}>
      <h2>Carrito de compras</h2>

      <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
       
        <div style={{ flex: 1 }}>
          {cart.map((it) => (
            <div
              key={it.id}
              style={{
                display: "flex",
                gap: 12,
                padding: 12,
                border: "1px solid #ddd",
                marginBottom: 8,
              }}
            >
              <img
                src={it.image}
                alt={it.title}
                style={{
                  width: 80,
                  height: 80,
                  objectFit: "cover",
                  borderRadius: 6,
                }}
              />

              <div style={{ flex: 1 }}>
                <h4 style={{ marginBottom: 6 }}>{it.title}</h4>
                <p>Cantidad: {it.quantity}</p>
                <p>Precio unitario: ${it.price}</p>
                <p>Subtotal: ${(it.price * it.quantity).toFixed(2)}</p>

                <button onClick={() => removeItem(it.id)} style={{ marginTop: 6 }}>
                  Eliminar
                </button>
              </div>
            </div>
          ))}

          
          <div style={{ marginTop: 12 }}>
            <strong>Total: ${getTotalPrice()}</strong>
          </div>

          <div style={{ marginTop: 12 }}>
            <button onClick={clearCart}>Vaciar carrito</button>
          </div>
        </div>

        
        <aside style={{ width: 320 }}>
          <h3>Finalizar compra</h3>
          <CheckoutForm />
        </aside>
      </div>
    </div>
  );
}


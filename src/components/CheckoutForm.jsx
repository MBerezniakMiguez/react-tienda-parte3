import React, { useState } from "react";
import { useCart } from "../context/CartContext";

export default function CheckoutForm() {
  const { cart, getTotalPrice, clearCart } = useCart();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [orderId, setOrderId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const generatedId =
      "ORD-" + Math.random().toString(36).slice(2, 9).toUpperCase();

    setOrderId(generatedId);
    clearCart();

    
  };

  if (orderId) {
    return (
      <div>
        <h4>Gracias por tu compra, {name || "cliente"}!</h4>
        <p>
          Número de orden: <strong>{orderId}</strong>
        </p>
        <p>Email: {email}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", flexDirection: "column", gap: 8 }}
    >
      <label>
        Nombre
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ width: "100%" }}
        />
      </label>

      <label>
        Email
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ width: "100%" }}
        />
      </label>

      <div>
        <strong>Total a pagar: ${getTotalPrice()}</strong>
      </div>

      <button type="submit" style={{ marginTop: 8 }}>
        Comprar
      </button>
    </form>
  );
}

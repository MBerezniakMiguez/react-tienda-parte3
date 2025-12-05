import { createContext, useContext, useState } from "react";

export const CartContext = createContext();


export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  
  const isInCart = (id) => cart.some((p) => p.id === id);

  
  const addToCart = (item, quantity) => {
    if (isInCart(item.id)) {
      setCart((prev) =>
        prev.map((p) =>
          p.id === item.id ? { ...p, quantity: p.quantity + quantity } : p
        )
      );
    } else {
      setCart((prev) => [...prev, { ...item, quantity }]);
    }
  };

  
  const removeItem = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  
  const clearCart = () => {
    setCart([]);
  };

  
  const getTotalItems = () => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  };

  
  const getTotalPrice = () => {
    return cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeItem,
        clearCart,
        getTotalItems,
        getTotalPrice,
        isInCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

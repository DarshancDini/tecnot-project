import { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState('');

  function addToCart(product) {
    setCart(prevCart => {
      // Check if item already in cart
      const found = prevCart.find(item => item.id === product.id);
      if (found) {
        // Increase qty
        return prevCart.map(item =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      } else {
        // Add new item
        return [...prevCart, { ...product, qty: 1 }];
      }
    });
    
    // Show message for 2 sec
    setMessage(product.title + ' added to cart');
    setTimeout(() => setMessage(''), 2000);
  }

  function changeQty(id, newQty) {
    if (newQty < 1) return;
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id ? { ...item, qty: newQty } : item
      )
    );
  }

  function removeItem(id) {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  }

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <CartContext.Provider value={{
      cart, addToCart, changeQty, removeItem,
      totalItems, totalPrice, message
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
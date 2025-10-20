// CartContext.jsx
import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // 1️⃣ 초기 로드: localStorage에서 불러오기
  useEffect(() => {
    const stored = localStorage.getItem("cart");
    if (stored) {
      try {
        setCart(JSON.parse(stored));
      } catch {
        console.error("저장된 cart 데이터가 손상되었습니다.");
      }
    }
  }, []);

  // 2️⃣ cart 변경 시 저장
  useEffect(() => {
    // console.log("CartContext >> cart 변경: ", cart);
    if (cart.length > 0) {
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  }, [cart]);

  const addToCart = (newItem) => {
    setCart((prev) => {
      const exist = prev.find(
        (item) =>
          Number(item.id) === Number(newItem.id) &&
          Number(item.size) === newItem.size
      );

      if (exist) {
        return prev.map((item) =>
          Number(item.id) === Number(newItem.id) &&
          Number(item.size) === Number(newItem.size)
            ? { ...item, qty: item.qty + newItem.qty }
            : item
        );
      }
      // ✅ 명확히 새 객체 복사 (price 포함)
      return [...prev, { ...newItem }];
      //   return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) =>
    setCart((prev) => prev.filter((item) => item.id != id));
  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}

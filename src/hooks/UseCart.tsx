import { useContext } from "react";
import { CartContext, type CartContextType } from "../context/CartContext";

// custom hook, agar bersih dan aman dari null
export function useCart(): CartContextType {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart harus digunakan di dalam <CartProvider>");
  }

  return context
}

import { createContext, useCallback, useMemo, useState, type ReactNode } from "react";
import type { ProductType } from "../data/product";




export interface CartItem extends ProductType {
  quantity : number
}

export interface CartContextType {
  cart : CartItem[]
  totalItems: number,
  totalPrice: number,
  addToCart: (product: ProductType) => void;
  removeFromCart: (id: number) => void;
  clearCart : () => void
}

export const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({children} : {children : ReactNode}) {
  const [cart, setCart] = useState<CartItem[]>([])

  const addToCart = useCallback((product : ProductType) => {

    // Add product to cart dengan beberapa kondisi
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id)
      // jika item sudah ada, cukup ditambah quantitynya
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      // jika belum ada, tambah product sebagai item baru
      return [...prevCart,{...product,quantity:1}]
    })

  } , []) // Dependency array kosong karena kita memakai updater function (prevCart => ...)

  const removeFromCart = useCallback((productId: number) => {
      setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
    }, []);

    const clearCart = useCallback(() => {
      setCart([]);
    }, []);

    // 2. Hitung total item & total harga dengan useMemo
    const totalItems = useMemo(
      () => cart.reduce((sum, item) => sum + item.quantity, 0),
      [cart]
    );

    const totalPrice = useMemo(
      () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      [cart]
    );

  return (
    <CartContext.Provider
      value={
        {
        cart,
        totalItems,
        totalPrice,
        addToCart,
        removeFromCart,
        clearCart
        }
      }
    >
      {children}
    </CartContext.Provider>
  )
}

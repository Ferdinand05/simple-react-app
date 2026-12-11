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
  clearCart: () => void,
  decreaseQuantity: (productId: number) => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
}

export const CartContext = createContext<CartContextType | null>(null)

// fungsi menambahkan product ke keranjang
export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])

  const addToCart = useCallback((product: ProductType) => {
    console.log("AddToCart is running")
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
      return [...prevCart, { ...product, quantity: 1 }]
    })

  }, []) // Dependency array kosong karena kita memakai updater function (prevCart => ...)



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

  const decreaseQuantity = useCallback((productId: number) => {
    setCart((prevCart) => {
      // 1. Cari dulu item-nya di keranjang
      const targetItem = prevCart.find((item) => item.id === productId);

      // Jika item tidak ditemukan, kembalikan array lama
      if (!targetItem) return prevCart;

      // 2. Jika quantity-nya tinggal 1, hapus item tersebut dari array!
      // Petunjuk: gunakan .filter(...)
      if (targetItem.quantity === 1) {
        return prevCart.filter((item) => item.id !== targetItem.id); // <-- Bagian 1: syarat agar item selain productId tetap bertahan
      }

      // 3. Jika quantity > 1, kurangi quantity-nya sebanyak 1
      // Petunjuk: mirip seperti di addToCart, tapi dikurangi 1
      return prevCart.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity - 1 } // <-- Bagian 2: nilai quantity baru
          : item
      );
    });
  }, []);


  const [isCartOpen, setIsCartOpen] = useState(false)

  const openCart = useCallback(() => {
    setIsCartOpen(true)
    console.log("Opening cart");
  },[]);
  const closeCart = useCallback(() => {
      setIsCartOpen(false)
    console.log("Closing cart");
    },[]);

  return (
    <CartContext.Provider
      value={
        {
        cart,
        totalItems,
        totalPrice,
        addToCart,
        removeFromCart,
        clearCart,
        decreaseQuantity,
        openCart,
        closeCart,
        isCartOpen
        }
      }
    >
      {children}
    </CartContext.Provider>
  )
}

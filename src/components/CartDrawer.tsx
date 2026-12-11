import { useCart } from "../hooks/UseCart";

export function CartDrawer() {
  const {
    cart,
    totalPrice,
    isCartOpen,
    closeCart,
    decreaseQuantity,
    addToCart,
    clearCart,
  } = useCart();

  // Jika drawer sedang tertutup, jangan render apa pun
  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop gelap di belakang drawer */}
      <div
        onClick={closeCart} // <-- Bagian 1: tutup drawer saat area gelap di luar panel diklik
        className="fixed inset-0 bg-black/40 backdrop-blur-xs"
      />

      {/* Panel Samping Kanan */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white p-6 shadow-xl">
        {/* Header Drawer */}
        <div className="flex items-center justify-between border-b pb-4">
          <h2 className="text-lg font-bold text-slate-900">Keranjang Belanja</h2>
          <button
            type="button"
            onClick={closeCart}
            className="cursor-pointer rounded-lg px-2.5 py-1 text-gray-500 hover:bg-gray-100"
          >
            ✕
          </button>
        </div>

        {/* Daftar Item */}
        <div className="flex-1 overflow-y-auto py-2">
          {cart.length === 0 ? (
            <p className="py-16 text-center text-gray-500">
              Keranjang masih kosong.
            </p>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-b py-3"
              >
                <div>
                  <p className="font-medium text-slate-900">{item.name}</p>
                  <p className="text-sm text-gray-500">
                    Rp {item.price.toLocaleString("id-ID")} x {item.quantity}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => decreaseQuantity(item.id)}
                    className="h-7 w-7 cursor-pointer rounded border border-gray-300 font-bold hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="w-6 text-center text-sm font-semibold">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="h-7 w-7 cursor-pointer rounded border border-gray-300 font-bold hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Total & Checkout (hanya muncul jika keranjang ada isinya) */}
        {cart.length > 0 && (
          <div className="border-t pt-4">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-base font-medium text-gray-600">Total</span>
              <span className="text-xl font-bold text-slate-900">
                Rp {totalPrice.toLocaleString("id-ID")}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                alert("Pesanan berhasil dibuat!");
                clearCart();
                closeCart();// <-- Bagian 2: kosongkan keranjang dan tutup drawer
              }}
              className="w-full cursor-pointer rounded-xl bg-slate-900 py-3 font-semibold text-white hover:bg-amber-500 hover:text-slate-950"
            >
              Checkout Sekarang
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

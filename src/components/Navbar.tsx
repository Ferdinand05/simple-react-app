import { useCart } from "../hooks/UseCart"

export function Navbar() {

  const {totalItems,totalPrice, openCart} = useCart()

  return (

    <>
      <nav>
        <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/90 backdrop-blur-xs">
              <div className="mx-auto flex  items-center justify-between px-10 py-8">
                <h1 className="text-xl font-bold tracking-tight text-slate-900">
                  Katalog Mini
                </h1>

            <div className="flex items-center gap-3 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white">
              <span onClick={openCart}>Keranjang</span>
                  <span className="rounded-full bg-amber-500 px-2 py-0.5 text-xs font-bold text-slate-950">
                    {totalItems}
                  </span>
                  {totalPrice > 0 && (
                    <span className="hidden text-xs text-slate-300 sm:inline">
                      (Rp {totalPrice.toLocaleString("id-ID")})
                    </span>
                  )}
                </div>
              </div>
            </header>
      </nav>
    </>

  )
}

import { memo } from "react";
import type { ProductType } from "../data/product";

interface CardProps {
  product: ProductType
  onAddToCart?: (product: ProductType) => void;
}

export const ProductCard = memo(({ product, onAddToCart }: CardProps) => {
    console.log("Card Rendred")
    return (
      <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
            {/* Container Gambar + Badge Kategori */}
            <div className="relative aspect-square w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold tracking-wide text-slate-800 backdrop-blur-xs dark:bg-slate-950/80 dark:text-slate-200">
                {product.category}
              </span>
            </div>

            {/* Informasi Produk & Tombol Aksi */}
            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h3 className="line-clamp-1 text-base font-semibold text-slate-900 dark:text-slate-100">
                  {product.name}
                </h3>
                <p className="mt-1 text-lg font-bold text-amber-600 dark:text-amber-400">
                  Rp {product.price.toLocaleString("id-ID")}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onAddToCart(product)}
                className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-amber-500 hover:text-slate-950 active:scale-[0.98] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
              >
                <span>+ Keranjang</span>
              </button>
            </div>
          </div>
    )
  }

)

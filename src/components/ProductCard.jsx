import { ShoppingCart, Star, Gamepad2 } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col hover:border-indigo-500/60 hover:-translate-y-0.5 transition duration-200 shadow-lg">
      <div className={`h-40 bg-gradient-to-br ${product.gradient} p-4 flex flex-col justify-between relative`}>
        <div className="flex items-center justify-between">
          <span className="bg-slate-950/75 backdrop-blur text-xs font-semibold px-2.5 py-1 rounded-lg text-slate-200 border border-white/10">
            {product.platform}
          </span>
          <span className="flex items-center gap-1 bg-slate-950/75 backdrop-blur text-xs font-bold px-2 py-1 rounded-lg text-amber-400">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            {product.rating}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-white/80 bg-black/30 px-2 py-0.5 rounded">
            {product.genre}
          </span>
          <Gamepad2 className="w-8 h-8 text-white/25" />
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-4">
        <div>
          <h3 className="font-bold text-slate-100 text-base leading-snug line-clamp-2">
            {product.title}
          </h3>
          <p className="text-xs text-slate-400 mt-1">Entrega digital inmediata</p>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
          <div>
            <span className="text-xs text-slate-400 block">Precio</span>
            <span className="text-lg font-extrabold text-white">${product.price.toFixed(2)}</span>
          </div>

          <button
            onClick={() => addToCart(product)}
            className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white text-xs font-semibold px-3.5 py-2.5 rounded-xl transition"
          >
            <ShoppingCart className="w-4 h-4" />
            Agregar
          </button>
        </div>
      </div>
    </article>
  );
}

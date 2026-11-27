import { useState } from "react";
import { X, Trash2, Plus, Minus, ShoppingBag, CheckCircle2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { db, isFirebaseConfigured } from "../firebase/config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function CartDrawer({ onOpenAuth }) {
  const { items, isOpen, setIsOpen, updateQuantity, removeFromCart, clearCart, subtotal } = useCart();
  const { user } = useAuth();
  const [orderComplete, setOrderComplete] = useState(false);
  const [processing, setProcessing] = useState(false);

  if (!isOpen) return null;

  const handleCheckout = async () => {
    if (!user) {
      setIsOpen(false);
      onOpenAuth();
      return;
    }

    setProcessing(true);
    try {
      if (isFirebaseConfigured && db) {
        await addDoc(collection(db, "orders"), {
          userId: user.uid,
          userEmail: user.email,
          items: items.map(({ id, title, price, quantity }) => ({ id, title, price, quantity })),
          total: Number(subtotal.toFixed(2)),
          createdAt: serverTimestamp()
        });
      }
      clearCart();
      setOrderComplete(true);
      setTimeout(() => {
        setOrderComplete(false);
        setIsOpen(false);
      }, 2400);
    } catch (error) {
      console.error("Error al procesar compra:", error);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-md bg-slate-900 border-l border-slate-800 h-full flex flex-col justify-between shadow-2xl">
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-indigo-400" />
            <h2 className="text-lg font-bold text-white">Tu Carrito</h2>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-white p-1 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {orderComplete ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <CheckCircle2 className="w-16 h-16 text-emerald-400 mb-3" />
              <h3 className="text-xl font-bold text-white">¡Compra exitosa!</h3>
              <p className="text-sm text-slate-400 mt-1">
                Tus claves digitales están listas en tu cuenta.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 py-12">
              <ShoppingBag className="w-12 h-12 text-slate-700 mb-3" />
              <p className="font-medium text-slate-300">Tu carrito está vacío</p>
              <p className="text-xs mt-1">Explora el catálogo y agrega tus juegos favoritos.</p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="bg-slate-800/70 border border-slate-700/70 rounded-xl p-3.5 flex items-center justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <h4 className="text-sm font-semibold text-white truncate">{item.title}</h4>
                  <span className="text-xs text-slate-400">{item.platform} · ${item.price.toFixed(2)}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="p-1 bg-slate-700 hover:bg-slate-600 rounded-lg text-slate-200"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-sm font-bold w-5 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="p-1 bg-slate-700 hover:bg-slate-600 rounded-lg text-slate-200"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-1 text-slate-400 hover:text-rose-400 ml-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && !orderComplete && (
          <div className="p-5 border-t border-slate-800 bg-slate-900 space-y-4">
            <div className="flex items-center justify-between text-base">
              <span className="text-slate-400">Total a pagar</span>
              <span className="text-2xl font-extrabold text-white">${subtotal.toFixed(2)}</span>
            </div>
            <button
              onClick={handleCheckout}
              disabled={processing}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-bold py-3 rounded-xl transition shadow-lg shadow-indigo-600/25"
            >
              {processing
                ? "Procesando..."
                : user
                ? "Finalizar Compra"
                : "Inicia sesión para comprar"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

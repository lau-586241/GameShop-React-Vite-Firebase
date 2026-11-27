import { useMemo, useState } from "react";
import { products } from "./data/products";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import CartDrawer from "./components/CartDrawer";
import AuthModal from "./components/AuthModal";

const genres = ["Todos", "Acción", "RPG", "Aventura", "Deportes", "Terror"];
const platforms = ["Todas", "PC", "PS5", "Xbox", "Nintendo Switch"];

export default function App() {
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("Todos");
  const [selectedPlatform, setSelectedPlatform] = useState("Todas");
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((game) => {
      const matchesSearch = game.title.toLowerCase().includes(search.toLowerCase());
      const matchesGenre = selectedGenre === "Todos" || game.genre === selectedGenre;
      const matchesPlatform = selectedPlatform === "Todas" || game.platform === selectedPlatform;
      return matchesSearch && matchesGenre && matchesPlatform;
    });
  }, [search, selectedGenre, selectedPlatform]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar
        search={search}
        setSearch={setSearch}
        onOpenAuth={() => setAuthModalOpen(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <section className="bg-gradient-to-r from-indigo-900/60 via-slate-900 to-purple-900/50 border border-indigo-500/25 rounded-3xl p-6 sm:p-8 mb-8">
          <span className="inline-block bg-indigo-500/20 text-indigo-300 text-xs font-bold px-3 py-1 rounded-full mb-3">
            Catálogo Oficial · {products.length} Videojuegos Disponibles
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Explora los mejores títulos digitales
          </h1>
          <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-2xl">
            Filtra por género o plataforma, agrega tus juegos al carrito y gestiona tus compras con tu cuenta de usuario.
          </p>
        </section>

        <section className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap gap-2">
            {genres.map((genre) => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                  selectedGenre === genre
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/25"
                    : "bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700"
                }`}
              >
                {genre}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs text-slate-400">Plataforma:</label>
            <select
              value={selectedPlatform}
              onChange={(e) => setSelectedPlatform(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-200 focus:outline-none focus:border-indigo-500"
            >
              {platforms.map((plat) => (
                <option key={plat} value={plat}>
                  {plat}
                </option>
              ))}
            </select>
          </div>
        </section>

        <div className="mb-4 text-xs text-slate-400">
          Mostrando <strong className="text-slate-200">{filteredProducts.length}</strong> de {products.length} productos
        </div>

        {filteredProducts.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center">
            <p className="text-slate-300 font-semibold">No se encontraron videojuegos con esos filtros.</p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedGenre("Todos");
                setSelectedPlatform("Todas");
              }}
              className="mt-3 text-xs font-semibold text-indigo-400 hover:underline"
            >
              Limpiar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-slate-900 py-6 text-center text-xs text-slate-500">
        GameShop · React, Vite, JavaScript & Firebase
      </footer>

      <CartDrawer onOpenAuth={() => setAuthModalOpen(true)} />
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </div>
  );
}

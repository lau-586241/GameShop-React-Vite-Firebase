const catalogSeeds = [
  { title: "Elden Ring: Shadow of the Erdtree", genre: "RPG", platform: "PS5", price: 69.99, color: "from-amber-700 to-stone-900" },
  { title: "God of War Ragnarök", genre: "Acción", platform: "PS5", price: 69.99, color: "from-sky-800 to-slate-900" },
  { title: "The Legend of Zelda: Tears of the Kingdom", genre: "Aventura", platform: "Nintendo Switch", price: 69.99, color: "from-emerald-700 to-teal-950" },
  { title: "Cyberpunk 2077: Phantom Liberty", genre: "RPG", platform: "PC", price: 54.99, color: "from-yellow-500 to-rose-900" },
  { title: "Red Dead Redemption 2", genre: "Aventura", platform: "PC", price: 39.99, color: "from-red-800 to-neutral-900" },
  { title: "EA Sports FC 26", genre: "Deportes", platform: "PS5", price: 69.99, color: "from-lime-600 to-emerald-950" },
  { title: "Resident Evil 4 Remake", genre: "Terror", platform: "PS5", price: 49.99, color: "from-rose-900 to-zinc-950" },
  { title: "Hollow Knight: Silksong", genre: "Aventura", platform: "PC", price: 24.99, color: "from-indigo-800 to-slate-950" },
  { title: "Halo Infinite", genre: "Acción", platform: "Xbox", price: 39.99, color: "from-teal-700 to-slate-900" },
  { title: "Mario Kart 8 Deluxe", genre: "Deportes", platform: "Nintendo Switch", price: 59.99, color: "from-red-600 to-blue-900" },
  { title: "Baldur's Gate 3", genre: "RPG", platform: "PC", price: 59.99, color: "from-purple-800 to-slate-950" },
  { title: "Marvel's Spider-Man 2", genre: "Acción", platform: "PS5", price: 69.99, color: "from-red-700 to-blue-950" },
  { title: "Forza Horizon 5", genre: "Deportes", platform: "Xbox", price: 49.99, color: "from-orange-600 to-pink-900" },
  { title: "Alan Wake 2", genre: "Terror", platform: "PC", price: 49.99, color: "from-slate-800 to-cyan-950" },
  { title: "Super Mario Bros. Wonder", genre: "Aventura", platform: "Nintendo Switch", price: 59.99, color: "from-rose-600 to-amber-800" },
  { title: "The Witcher 3: Wild Hunt Complete", genre: "RPG", platform: "PC", price: 29.99, color: "from-zinc-700 to-red-950" },
  { title: "Ghost of Tsushima Director's Cut", genre: "Acción", platform: "PS5", price: 59.99, color: "from-red-700 to-stone-900" },
  { title: "Silent Hill 2 Remake", genre: "Terror", platform: "PS5", price: 69.99, color: "from-stone-700 to-slate-950" },
  { title: "Starfield", genre: "RPG", platform: "Xbox", price: 59.99, color: "from-indigo-900 to-slate-950" },
  { title: "Metroid Dread", genre: "Aventura", platform: "Nintendo Switch", price: 49.99, color: "from-cyan-700 to-red-950" },
  { title: "Horizon Forbidden West", genre: "Aventura", platform: "PS5", price: 49.99, color: "from-orange-700 to-sky-950" },
  { title: "Doom Eternal", genre: "Acción", platform: "PC", price: 29.99, color: "from-red-800 to-orange-950" },
  { title: "NBA 2K26", genre: "Deportes", platform: "Xbox", price: 69.99, color: "from-blue-700 to-red-950" },
  { title: "Dead Space Remake", genre: "Terror", platform: "PC", price: 44.99, color: "from-amber-800 to-neutral-950" },
  { title: "Persona 5 Royal", genre: "RPG", platform: "Nintendo Switch", price: 39.99, color: "from-red-600 to-zinc-950" },
  { title: "Sekiro: Shadows Die Twice", genre: "Acción", platform: "PC", price: 39.99, color: "from-amber-700 to-zinc-900" },
  { title: "Final Fantasy VII Rebirth", genre: "RPG", platform: "PS5", price: 69.99, color: "from-emerald-800 to-slate-950" },
  { title: "Gran Turismo 7", genre: "Deportes", platform: "PS5", price: 59.99, color: "from-sky-700 to-zinc-950" },
  { title: "Phasmophobia", genre: "Terror", platform: "PC", price: 19.99, color: "from-slate-800 to-purple-950" },
  { title: "Animal Crossing: New Horizons", genre: "Aventura", platform: "Nintendo Switch", price: 59.99, color: "from-teal-500 to-emerald-900" }
];

const editions = ["Standard Edition", "Deluxe Edition", "Collector's Digital"];

export const products = Array.from({ length: 54 }, (_, idx) => {
  const seed = catalogSeeds[idx % catalogSeeds.length];
  const round = Math.floor(idx / catalogSeeds.length);
  const suffix = round === 0 ? "" : ` (${editions[round % editions.length]})`;
  const priceBoost = round * 10;

  return {
    id: `game-${idx + 1}`,
    title: `${seed.title}${suffix}`,
    genre: seed.genre,
    platform: seed.platform,
    price: Number((seed.price + priceBoost).toFixed(2)),
    rating: Number((4.2 + (idx % 8) * 0.1).toFixed(1)),
    gradient: seed.color,
    discount: idx % 5 === 0 ? 15 : 0,
    stock: 10 + (idx % 15)
  };
});

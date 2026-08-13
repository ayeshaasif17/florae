"use client";

import Link from "next/link";
import { Heart, ArrowLeft, Sparkles, Leaf, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

type Flower = {
  id: number;
  name: string;
  scientificName: string;
  meaning: string;
  category: string;
  color: string;
  image: string;
};

const flowers: Flower[] = [
  {
    id: 1,
    name: "Rose",
    scientificName: "Rosa",
    meaning: "Love & Passion",
    category: "Romantic",
    color: "Rose",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Lavender",
    scientificName: "Lavandula",
    meaning: "Calm & Serenity",
    category: "Peaceful",
    color: "Purple",
    image:
      "https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Sunflower",
    scientificName: "Helianthus",
    meaning: "Happiness & Joy",
    category: "Joy",
    color: "Yellow",
    image:
      "https://images.unsplash.com/photo-1470509037663-253afd7f0f51?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "Tulip",
    scientificName: "Tulipa",
    meaning: "Perfect Love",
    category: "Romantic",
    color: "Pink",
    image:
      "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    name: "Lotus",
    scientificName: "Nelumbo",
    meaning: "Purity & Rebirth",
    category: "Spiritual",
    color: "Pink",
    image:
      "https://images.unsplash.com/photo-1452719265449-25a1ea553885?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    name: "Daisy",
    scientificName: "Bellis perennis",
    meaning: "Innocence & Joy",
    category: "Joy",
    color: "White",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80",
  },
];

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("florea-favorites");

    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch {
        setFavorites([]);
      }
    }
  }, []);

  const favoriteFlowers = flowers.filter((flower) =>
    favorites.includes(flower.id)
  );

  const removeFavorite = (id: number) => {
    const updated = favorites.filter((favoriteId) => favoriteId !== id);

    setFavorites(updated);
    localStorage.setItem("florea-favorites", JSON.stringify(updated));
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#eee5ec] text-[#241c2b]">

      {/* BACKGROUND */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-125 w-125 rounded-full bg-[#c7a5c5]/35 blur-[130px]" />
        <div className="absolute -right-40 top-[25%] h-137.5 w-137.5 rounded-full bg-[#e7c9df]/70 blur-[140px]" />
        <div className="absolute -bottom-55 left-[30%] h-125 w-125 rounded-full bg-[#b89bb7]/25 blur-[130px]" />
      </div>

      {/* NAVIGATION */}
      <header className="relative z-30 px-6 py-6 sm:px-10 lg:px-14">
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/70 bg-white/55 px-5 py-3 shadow-[0_15px_50px_rgba(75,52,77,0.08)] backdrop-blur-2xl sm:px-7">

          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#765477]/10 bg-white/50 text-[#765477]">
              <Sparkles size={17} />
            </div>

            <span className="text-lg font-semibold tracking-[-0.03em]">
              FLORÉA
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">

            <Link
              href="/"
              className="text-sm text-[#5c515e]/70 transition hover:text-[#765477]"
            >
              Home
            </Link>

            <Link
              href="/explore"
              className="text-sm text-[#5c515e]/70 transition hover:text-[#765477]"
            >
              Explore
            </Link>

            <Link
              href="/about"
              className="text-sm text-[#5c515e]/70 transition hover:text-[#765477]"
            >
              About
            </Link>

            <Link
              href="/favorites"
              className="text-sm font-medium text-[#765477]"
            >
              Favorites
            </Link>

            <Link
              href="/profile"
              className="text-sm text-[#5c515e]/70 transition hover:text-[#765477]"
            >
              Profile
            </Link>

          </div>

          <Link
            href="/login"
            className="rounded-full bg-[#e4b9df] px-5 py-2.5 text-sm font-medium text-[#4b344d] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#dcaed7]"
          >
            Login
          </Link>

        </nav>
      </header>

      {/* MAIN */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-10 sm:px-10 lg:px-14">

        {/* BACK */}
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/45 px-5 py-2.5 text-xs font-medium text-[#5c415d] backdrop-blur-xl transition hover:bg-white/75"
        >
          <ArrowLeft size={15} />
          Back to Explore
        </Link>

        {/* TITLE */}
        <div className="mx-auto mt-10 max-w-2xl text-center">

          <div className="mx-auto mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#765477]/10 bg-white/45 text-[#8a6488] backdrop-blur-md">
            <Heart size={18} />
          </div>

          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#806280]">
            Your Collection
          </p>

          <h1 className="mt-3 text-5xl font-medium tracking-[-0.055em] text-[#29202e] sm:text-6xl">
            Your Favorites
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#5c515e]/70">
            Keep the flowers that inspire you close and revisit their
            meanings whenever you like.
          </p>

        </div>

        {/* EMPTY STATE */}
        {favoriteFlowers.length === 0 ? (

          <div className="mx-auto mt-12 max-w-2xl rounded-4xl border border-white/70 bg-white/45 px-6 py-16 text-center shadow-[0_20px_60px_rgba(75,52,77,0.08)] backdrop-blur-2xl">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#765477]/10 text-[#765477]">
              <Leaf size={25} />
            </div>

            <h2 className="mt-6 text-2xl font-medium text-[#332738]">
              No favorites yet
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#756677]/70">
              Explore the botanical collection and save the flowers
              that you love.
            </p>

            <Link
              href="/explore"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#765477] px-6 py-3 text-sm font-medium text-white shadow-md transition hover:-translate-y-0.5"
            >
              Explore Flowers
              <ArrowRight size={16} />
            </Link>

          </div>

        ) : (

          /* FLOWER GRID */
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {favoriteFlowers.map((flower) => (

              <div
                key={flower.id}
                className="group overflow-hidden rounded-[30px] border border-white/65 bg-white/45 shadow-[0_20px_55px_rgba(75,52,77,0.08)] backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(75,52,77,0.14)]"
              >

                {/* IMAGE */}
                <div className="relative h-56 overflow-hidden bg-[#e4d7e2]">

                  <img
                    src={flower.image}
                    alt={`${flower.name} flower`}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/25 via-transparent to-transparent" />

                  <div className="absolute bottom-3 left-3 rounded-full border border-white/50 bg-white/70 px-3 py-1 text-[9px] font-medium uppercase tracking-[0.12em] text-[#765477] backdrop-blur-md">
                    {flower.category}
                  </div>

                  {/* REMOVE FAVORITE */}
                  <button
                    type="button"
                    aria-label={`Remove ${flower.name} from favorites`}
                    onClick={() => removeFavorite(flower.id)}
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/70 bg-[#765477] text-white shadow-sm backdrop-blur-md transition hover:scale-105"
                  >
                    <Heart size={15} fill="currentColor" />
                  </button>

                </div>

                {/* CONTENT */}
                <div className="p-5">

                  <div className="flex items-start justify-between gap-3">

                    <div>

                      <h2 className="text-xl font-medium tracking-tight text-[#332738]">
                        {flower.name}
                      </h2>

                      <p className="mt-1 text-xs italic text-[#756677]/55">
                        {flower.scientificName}
                      </p>

                    </div>

                    <span className="rounded-full bg-[#765477]/10 px-2.5 py-1 text-[9px] font-medium uppercase tracking-wider text-[#765477]">
                      {flower.color}
                    </span>

                  </div>

                  <div className="mt-5">

                    <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#756677]/45">
                      Meaning
                    </p>

                    <p className="mt-1 text-sm font-medium text-[#765477]">
                      {flower.meaning}
                    </p>

                  </div>

                  <Link
                    href={`/flowers/${flower.id}`}
                    className="group/btn mt-5 flex items-center justify-between rounded-2xl border border-[#765477]/10 bg-white/45 px-4 py-3 text-xs font-medium text-[#5c415d] transition hover:bg-white/75"
                  >
                    Discover Flower

                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover/btn:translate-x-1"
                    />
                  </Link>

                </div>

              </div>

            ))}

          </div>

        )}

      </section>

    </main>
  );
}
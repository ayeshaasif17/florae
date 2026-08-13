"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Heart,
  Sparkles,
  Leaf,
  Check,
} from "lucide-react";
import { useState } from "react";

type Flower = {
  id: number;
  name: string;
  scientificName: string;
  meaning: string;
  category: string;
  color: string;
  image: string;
  description: string;
  symbolism: string[];
  facts: string[];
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
      "https://images.unsplash.com/photo-1496062031456-07b8f162a322?auto=format&fit=crop&w=1200&q=85",
    description:
      "The rose is one of the world's most recognized flowers, celebrated for its beauty, fragrance, and timeless connection with love.",
    symbolism: ["Love", "Passion", "Romance", "Beauty"],
    facts: [
      "Roses belong to the genus Rosa.",
      "There are thousands of cultivated rose varieties.",
      "Different rose colors can represent different emotions.",
    ],
  },

  {
    id: 2,
    name: "Lavender",
    scientificName: "Lavandula",
    meaning: "Calm & Serenity",
    category: "Peaceful",
    color: "Purple",
    image:
      "https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&w=1200&q=85",
    description:
      "Lavender is admired for its delicate purple flowers and distinctive fragrance. It has long been associated with calmness and tranquility.",
    symbolism: ["Peace", "Calm", "Serenity", "Grace"],
    facts: [
      "Lavender belongs to the genus Lavandula.",
      "It is famous for its aromatic fragrance.",
      "Lavender flowers are commonly purple or violet.",
    ],
  },

  {
    id: 3,
    name: "Sunflower",
    scientificName: "Helianthus",
    meaning: "Happiness & Joy",
    category: "Joy",
    color: "Yellow",
    image:
      "https://images.unsplash.com/photo-1597848212624-e19e6a4f9e2a?auto=format&fit=crop&w=1200&q=85",
    description:
      "Bright and cheerful, the sunflower is famous for its golden petals and large central disk. It represents warmth, happiness, and optimism.",
    symbolism: ["Happiness", "Joy", "Optimism", "Warmth"],
    facts: [
      "Sunflowers belong to the genus Helianthus.",
      "The common sunflower is Helianthus annuus.",
      "Sunflower heads are actually made of many tiny flowers.",
    ],
  },

  {
    id: 4,
    name: "Tulip",
    scientificName: "Tulipa",
    meaning: "Perfect Love",
    category: "Romantic",
    color: "Pink",
    image:
      "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=1200&q=85",
    description:
      "Tulips are elegant spring flowers known for their simple shapes and vibrant colors. They have become a classic symbol of perfect and sincere love.",
    symbolism: ["Perfect Love", "Elegance", "Affection", "Renewal"],
    facts: [
      "Tulips belong to the genus Tulipa.",
      "There are thousands of tulip cultivars.",
      "Tulips grow from bulbs.",
    ],
  },

  {
    id: 5,
    name: "Lotus",
    scientificName: "Nelumbo",
    meaning: "Purity & Rebirth",
    category: "Spiritual",
    color: "Pink",
    image:
      "https://images.unsplash.com/photo-1507501336603-6e31b1f3c8a8?auto=format&fit=crop&w=1200&q=85",
    description:
      "The lotus is an iconic aquatic flower associated with purity, renewal, and spiritual transformation.",
    symbolism: ["Purity", "Rebirth", "Growth", "Transformation"],
    facts: [
      "Lotus plants belong to the genus Nelumbo.",
      "Lotus flowers grow in aquatic environments.",
      "The flower can emerge from muddy water while remaining remarkably clean.",
    ],
  },

  {
    id: 6,
    name: "Daisy",
    scientificName: "Bellis perennis",
    meaning: "Innocence & Joy",
    category: "Joy",
    color: "White",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85",
    description:
      "The daisy is a simple and cheerful flower often associated with innocence, freshness, and happiness.",
    symbolism: ["Innocence", "Joy", "Purity", "Freshness"],
    facts: [
      "Bellis perennis is commonly known as the common daisy.",
      "Daisies belong to the Asteraceae family.",
      "What looks like one flower is actually a collection of many tiny flowers.",
    ],
  },
];

export default function FlowerDetailsPage() {
  const params = useParams();
  const [isFavorite, setIsFavorite] = useState(false);

  const flowerId = Number(params.id);

  const flower = flowers.find((item) => item.id === flowerId);

  if (!flower) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#eee5ec] px-6 text-[#241c2b]">
        <div className="rounded-[30px] border border-white/70 bg-white/50 p-10 text-center shadow-xl backdrop-blur-2xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#765477]/10 text-[#765477]">
            <Leaf size={24} />
          </div>

          <h1 className="mt-5 text-2xl font-medium">
            Flower not found
          </h1>

          <p className="mt-2 text-sm text-[#756677]/70">
            The flower you are looking for does not exist.
          </p>

          <Link
            href="/flowers"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#765477] px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5"
          >
            <ArrowLeft size={16} />
            Back to Explore
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#eee5ec] text-[#241c2b]">

      {/* BACKGROUND */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-10 h-125 w-125 rounded-full bg-[#c7a5c5]/35 blur-[130px]" />

        <div className="absolute -right-40 top-[30%] h-138 w-138 rounded-full bg-[#e7c9df]/70 blur-[140px]" />

        <div className="absolute -bottom-50 left-[30%] h-125 w-125 rounded-full bg-[#b89bb7]/25 blur-[130px]" />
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
              href="/flowers"
              className="text-sm font-medium text-[#765477]"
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
              className="text-sm text-[#5c515e]/70 transition hover:text-[#765477]"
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
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-24 pt-8 sm:px-10 lg:px-14">

        {/* BACK BUTTON */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Link
            href="/flowers"
            className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/45 px-5 py-2.5 text-xs font-medium text-[#5c415d] backdrop-blur-xl transition hover:bg-white/75"
          >
            <ArrowLeft size={15} />
            Back to Explore
          </Link>
        </motion.div>

        {/* CONTENT */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">

          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative overflow-hidden rounded-[38px] border border-white/70 bg-white/45 shadow-[0_25px_80px_rgba(75,52,77,0.12)] backdrop-blur-2xl"
          >
            <div className="relative h-130 overflow-hidden sm:h-150">

              <img
                src={flower.image}
                alt={`${flower.name} flower`}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-linear-to-t from-[#241c2b]/35 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6">
                <span className="rounded-full border border-white/60 bg-white/65 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#5c415d] backdrop-blur-xl">
                  {flower.category}
                </span>
              </div>

              <button
                type="button"
                aria-label="Add to favorites"
                onClick={() => setIsFavorite(!isFavorite)}
                className={`absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full border border-white/70 backdrop-blur-xl transition hover:scale-105 ${
                  isFavorite
                    ? "bg-[#765477] text-white"
                    : "bg-white/65 text-[#765477]"
                }`}
              >
                <Heart
                  size={19}
                  fill={isFavorite ? "currentColor" : "none"}
                />
              </button>

            </div>
          </motion.div>

          {/* INFORMATION */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col justify-center"
          >

            <div className="mb-5 flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#765477]/10 bg-white/50 text-[#765477]">
                <Leaf size={17} />
              </div>

              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#806280]">
                Botanical Discovery
              </p>

            </div>

            <h1 className="text-5xl font-medium tracking-[-0.055em] text-[#29202e] sm:text-6xl">
              {flower.name}
            </h1>

            <p className="mt-3 text-base italic text-[#756677]/60">
              {flower.scientificName}
            </p>

            {/* MEANING */}
            <div className="mt-8 rounded-[26px] border border-white/70 bg-white/45 p-6 shadow-[0_15px_50px_rgba(75,52,77,0.07)] backdrop-blur-2xl">

              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#756677]/50">
                Meaning
              </p>

              <p className="mt-2 text-xl font-medium text-[#765477]">
                {flower.meaning}
              </p>

            </div>

            {/* DESCRIPTION */}
            <p className="mt-7 text-sm leading-7 text-[#5c515e]/75">
              {flower.description}
            </p>

            {/* META */}
            <div className="mt-7 grid grid-cols-2 gap-3">

              <div className="rounded-2xl border border-white/70 bg-white/40 p-4 backdrop-blur-xl">

                <p className="text-[9px] uppercase tracking-[0.15em] text-[#756677]/50">
                  Category
                </p>

                <p className="mt-1 text-sm font-medium text-[#5c415d]">
                  {flower.category}
                </p>

              </div>

              <div className="rounded-2xl border border-white/70 bg-white/40 p-4 backdrop-blur-xl">

                <p className="text-[9px] uppercase tracking-[0.15em] text-[#756677]/50">
                  Color
                </p>

                <p className="mt-1 text-sm font-medium text-[#5c415d]">
                  {flower.color}
                </p>

              </div>

            </div>

          </motion.div>

        </div>

        {/* SYMBOLISM + FACTS */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-10 grid gap-8 lg:grid-cols-2"
        >

          {/* SYMBOLISM */}
          <div className="rounded-[30px] border border-white/70 bg-white/45 p-7 shadow-[0_20px_60px_rgba(75,52,77,0.07)] backdrop-blur-2xl">

            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#806280]">
              Symbolism
            </p>

            <h2 className="mt-2 text-2xl font-medium tracking-tight text-[#332738]">
              What {flower.name} represents
            </h2>

            <div className="mt-6 flex flex-wrap gap-2">

              {flower.symbolism.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-full border border-[#765477]/10 bg-[#765477]/5 px-4 py-2.5 text-xs font-medium text-[#765477]"
                >
                  <Check size={13} />
                  {item}
                </div>
              ))}

            </div>

          </div>

          {/* FACTS */}
          <div className="rounded-[30px] border border-white/70 bg-white/45 p-7 shadow-[0_20px_60px_rgba(75,52,77,0.07)] backdrop-blur-2xl">

            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#806280]">
              Did you know?
            </p>

            <h2 className="mt-2 text-2xl font-medium tracking-tight text-[#332738]">
              Interesting facts
            </h2>

            <div className="mt-5 space-y-4">

              {flower.facts.map((fact, index) => (
                <div
                  key={fact}
                  className="flex gap-3"
                >

                  <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#765477]/10 text-[10px] font-semibold text-[#765477]">
                    {index + 1}
                  </div>

                  <p className="text-sm leading-6 text-[#5c515e]/75">
                    {fact}
                  </p>

                </div>
              ))}

            </div>

          </div>

        </motion.div>

      </section>

    </main>
  );
}
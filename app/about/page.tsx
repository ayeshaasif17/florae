"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Heart,
  Leaf,
  Sparkles,
  Flower2,
  Search,
} from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Search,
    title: "Discover",
    description:
      "Explore a curated collection of beautiful flowers and discover their unique meanings, colors, and stories.",
  },
  {
    icon: BookOpen,
    title: "Learn",
    description:
      "Learn interesting botanical facts and understand the symbolism connected to flowers from around the world.",
  },
  {
    icon: Heart,
    title: "Save",
    description:
      "Keep your favorite flowers in one personal collection so you can easily return to the ones you love.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#eee5ec] text-[#241c2b]">
      {/* BACKGROUND */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-10 h-125 w-125 rounded-full bg-[#c7a5c5]/35 blur-[130px]" />

        <div className="absolute -right-40 top-[25%] h-137.5 w-137.5 rounded-full bg-[#e7c9df]/70 blur-[140px]" />

        <div className="absolute -bottom-48 left-[30%] h-125 w-125 rounded-full bg-[#b89bb7]/25 blur-[130px]" />
      </div>

      {/* NAVIGATION */}
      <header className="relative z-30 px-6 py-6 sm:px-10 lg:px-14">
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/70 bg-white/55 px-5 py-3 shadow-[0_15px_50px_rgba(75,52,77,0.08)] backdrop-blur-2xl sm:px-7">
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#765477]/10 bg-white/50 text-[#765477]">
              <Sparkles size={17} />
            </div>

            <span className="text-lg font-semibold tracking-[-0.03em]">
              FLORÉA
            </span>
          </Link>

          {/* NAV LINKS */}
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
              className="text-sm font-medium text-[#765477]"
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

          {/* LOGIN */}
          <Link
            href="/login"
            className="rounded-full bg-[#e4b9df] px-5 py-2.5 text-sm font-medium text-[#4b344d] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#dcaed7]"
          >
            Login
          </Link>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-16 pt-12 sm:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* ICON */}
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#765477]/10 bg-white/45 text-[#8a6488] backdrop-blur-md">
            <Leaf size={19} />
          </div>

          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#806280]">
            About FLORÉA
          </p>

          <h1 className="mt-4 text-5xl font-medium tracking-[-0.055em] text-[#29202e] sm:text-6xl lg:text-7xl">
            Discover the beauty
            <br />
            <span className="text-[#765477]">behind every flower.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#5c515e]/70 sm:text-[15px]">
            FLORÉA is an interactive botanical discovery experience created
            to help you explore flowers, understand their meanings, and
            appreciate the stories hidden within nature.
          </p>
        </motion.div>
      </section>

      {/* INTRODUCTION CARD */}
      <section className="relative z-10 mx-auto max-w-5xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="overflow-hidden rounded-[38px] border border-white/70 bg-white/45 p-8 shadow-[0_25px_80px_rgba(75,52,77,0.10)] backdrop-blur-2xl sm:p-12"
        >
          <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            {/* DECORATIVE BOTANICAL AREA */}
            <div className="relative flex min-h-70 items-center justify-center overflow-hidden rounded-[30px] bg-linear-to-br from-[#dbc4d8]/70 via-[#eadce7]/70 to-[#d2bfd1]/60">
              <div className="absolute h-48 w-48 rounded-full bg-[#b999b8]/25 blur-3xl" />

              <motion.div
                animate={{
                  rotate: [0, 3, -3, 0],
                  y: [0, -5, 5, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative"
              >
                <div className="flex h-32 w-32 items-center justify-center rounded-full border border-white/60 bg-white/35 shadow-[0_20px_50px_rgba(75,52,77,0.10)] backdrop-blur-xl">
                  <Flower2
                    size={68}
                    strokeWidth={1}
                    className="text-[#765477]"
                  />
                </div>
              </motion.div>

              <div className="absolute left-7 top-7 h-3 w-3 rounded-full bg-[#765477]/30" />
              <div className="absolute bottom-10 right-10 h-4 w-4 rounded-full bg-[#a77aa4]/25" />
              <div className="absolute right-8 top-16 h-2 w-2 rounded-full bg-[#765477]/25" />
            </div>

            {/* TEXT */}
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#806280]">
                Our Story
              </p>

              <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] text-[#332738] sm:text-4xl">
                Where nature meets curiosity.
              </h2>

              <div className="mt-6 space-y-4 text-sm leading-7 text-[#5c515e]/75">
                <p>
                  Flowers have always carried more than beauty. Across
                  different cultures and generations, they have represented
                  love, friendship, hope, peace, celebration, and renewal.
                </p>

                <p>
                  FLORÉA brings these ideas together in one calm and
                  interactive digital space where you can discover flowers
                  and learn what makes each one special.
                </p>

                <p>
                  Whether you are searching for the meaning of a particular
                  flower or simply exploring nature&apos;s beauty, FLORÉA is
                  designed to make that journey simple, elegant, and enjoyable.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* WHAT YOU CAN DO */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-20 sm:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#806280]">
            The Experience
          </p>

          <h2 className="mt-3 text-4xl font-medium tracking-tighter text-[#332738] sm:text-5xl">
            Explore. Learn. Remember.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#5c515e]/65">
            Everything you need to turn a simple flower search into a
            meaningful botanical discovery.
          </p>
        </motion.div>

        {/* FEATURE CARDS */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -5 }}
                className="rounded-[30px] border border-white/70 bg-white/45 p-7 shadow-[0_20px_60px_rgba(75,52,77,0.07)] backdrop-blur-2xl transition-shadow duration-300 hover:shadow-[0_28px_70px_rgba(75,52,77,0.12)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#765477]/10 bg-[#765477]/5 text-[#765477]">
                  <Icon size={20} strokeWidth={1.7} />
                </div>

                <h3 className="mt-6 text-xl font-medium text-[#332738]">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#5c515e]/70">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* VALUES */}
      <section className="relative z-10 mx-auto max-w-5xl px-6 pb-20 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-[36px] border border-white/70 bg-white/45 p-8 text-center shadow-[0_20px_60px_rgba(75,52,77,0.07)] backdrop-blur-2xl sm:p-12"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#765477]/10 text-[#765477]">
            <Sparkles size={19} />
          </div>

          <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#806280]">
            Our Philosophy
          </p>

          <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] text-[#332738] sm:text-4xl">
            Small details make nature unforgettable.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#5c515e]/70">
            FLORÉA focuses on making botanical information feel approachable
            and beautiful. Every flower has its own character, symbolism,
            color, and story — and every discovery can become a little
            moment of inspiration.
          </p>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="relative z-10 mx-auto max-w-4xl px-6 pb-24 sm:px-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-[36px] border border-[#765477]/10 bg-[#765477] p-8 text-center shadow-[0_25px_80px_rgba(75,52,77,0.18)] sm:p-12"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white">
            <Leaf size={20} />
          </div>

          <h2 className="mt-5 text-3xl font-medium tracking-[-0.04em] text-white sm:text-4xl">
            Ready to discover something beautiful?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/70">
            Explore the FLORÉA collection and discover the meaning behind
            nature&apos;s most fascinating flowers.
          </p>

          <Link
            href="/explore"
            className="group mx-auto mt-7 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-[#5c415d] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#faf5fa]"
          >
            Explore Flowers
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/60 px-6 py-8 sm:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-2">
            <Leaf size={15} className="text-[#765477]" />
            <span className="text-sm font-medium text-[#5c415d]">
              FLORÉA
            </span>
          </div>

          <p className="text-xs text-[#756677]/55">
            Discover the beauty and meaning of flowers.
          </p>

          <Link
            href="/explore"
            className="text-xs font-medium text-[#765477] transition hover:text-[#5c415d]"
          >
            Explore Collection →
          </Link>
        </div>
      </footer>
    </main>
  );
}
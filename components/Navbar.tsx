"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Sparkles,
  Heart,
  User,
  Menu,
  X,
  LogIn,
} from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="relative z-50 px-4 py-4 sm:px-6 sm:py-6 lg:px-10">
      <nav className="mx-auto max-w-7xl">
        {/* MAIN NAVBAR */}
        <div className="flex items-center justify-between rounded-full border border-white/70 bg-white/55 px-4 py-3 shadow-[0_15px_50px_rgba(75,52,77,0.08)] backdrop-blur-2xl sm:px-6">

          {/* LOGO */}
          <Link
            href="/"
            onClick={closeMenu}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#765477]/10 bg-white/60 text-[#765477] sm:h-10 sm:w-10">
              <Sparkles size={16} />
            </div>

            <span className="text-base font-semibold tracking-[-0.03em] text-[#241c2b] sm:text-lg">
              FLORÉA
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-7 md:flex">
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
              className="flex items-center gap-1.5 text-sm text-[#5c515e]/70 transition hover:text-[#765477]"
            >
              <Heart size={14} />
              Favorites
            </Link>

            <Link
              href="/profile"
              className="flex items-center gap-1.5 text-sm text-[#5c515e]/70 transition hover:text-[#765477]"
            >
              <User size={14} />
              Profile
            </Link>
          </div>

          {/* DESKTOP LOGIN */}
          <Link
            href="/login"
            className="hidden rounded-full bg-[#e4b9df] px-5 py-2.5 text-sm font-medium text-[#4b344d] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#dcaed7] md:block"
          >
            Login
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#765477]/10 bg-white/60 text-[#765477] transition hover:bg-white md:hidden"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="mt-3 overflow-hidden rounded-[28px] border border-white/70 bg-white/65 p-3 shadow-[0_20px_60px_rgba(75,52,77,0.12)] backdrop-blur-2xl md:hidden">

            {/* HOME */}
            <Link
              href="/"
              onClick={closeMenu}
              className="flex items-center rounded-2xl px-4 py-3.5 text-sm font-medium text-[#5c515e] transition hover:bg-white/70 hover:text-[#765477]"
            >
              Home
            </Link>

            {/* EXPLORE */}
            <Link
              href="/explore"
              onClick={closeMenu}
              className="flex items-center rounded-2xl px-4 py-3.5 text-sm font-medium text-[#5c515e] transition hover:bg-white/70 hover:text-[#765477]"
            >
              Explore
            </Link>

            {/* ABOUT */}
            <Link
              href="/about"
              onClick={closeMenu}
              className="flex items-center rounded-2xl px-4 py-3.5 text-sm font-medium text-[#5c515e] transition hover:bg-white/70 hover:text-[#765477]"
            >
              About
            </Link>

            {/* FAVORITES */}
            <Link
              href="/favorites"
              onClick={closeMenu}
              className="flex items-center gap-3 rounded-2xl px-4 py-3.5 text-sm font-medium text-[#5c515e] transition hover:bg-white/70 hover:text-[#765477]"
            >
              <Heart size={16} />
              Favorites
            </Link>

            {/* PROFILE */}
            <Link
              href="/profile"
              onClick={closeMenu}
              className="flex items-center gap-3 rounded-2xl px-4 py-3.5 text-sm font-medium text-[#5c515e] transition hover:bg-white/70 hover:text-[#765477]"
            >
              <User size={16} />
              Profile
            </Link>

            {/* DIVIDER */}
            <div className="my-2 h-px bg-[#765477]/10" />

            {/* LOGIN */}
            <Link
              href="/login"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-2xl bg-[#765477] px-4 py-3.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#68486a]"
            >
              <LogIn size={16} />
              Login
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
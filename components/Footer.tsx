"use client";

import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Leaf,
  Mail,
  Sparkles,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-20 overflow-hidden border-t border-white/70 bg-[#eee5ec] text-[#241c2b]">
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-[#c7a5c5]/25 blur-[100px]" />
        <div className="absolute -right-32 top-0 h-80 w-80 rounded-full bg-[#e7c9df]/45 blur-[110px]" />
      </div>

      {/* MAIN FOOTER */}
      <div className="relative mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-14">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* BRAND */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#765477]/10 bg-white/60 text-[#765477] shadow-sm backdrop-blur-md">
                <Sparkles size={18} />
              </div>

              <span className="text-xl font-semibold tracking-[-0.03em]">
                FLORÉA
              </span>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-[#5c515e]/70">
              Discover the beauty, symbolism, origins, and stories hidden
              within nature&apos;s most fascinating flowers.
            </p>

            <Link
              href="/explore"
              className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#765477] px-6 py-3 text-sm font-medium text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#68486a]"
            >
              Explore Flowers

              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* EXPLORE */}
          <div>
            <h3 className="text-sm font-semibold text-[#332738]">
              Explore
            </h3>

            <div className="mt-5 flex flex-col gap-3">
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
                Explore Flowers
              </Link>

              <Link
                href="/favorites"
                className="text-sm text-[#5c515e]/70 transition hover:text-[#765477]"
              >
                Favorites
              </Link>

              <Link
                href="/about"
                className="text-sm text-[#5c515e]/70 transition hover:text-[#765477]"
              >
                About FLORÉA
              </Link>
            </div>
          </div>

          {/* ACCOUNT */}
          <div>
            <h3 className="text-sm font-semibold text-[#332738]">
              Account
            </h3>

            <div className="mt-5 flex flex-col gap-3">
              <Link
                href="/login"
                className="text-sm text-[#5c515e]/70 transition hover:text-[#765477]"
              >
                Login
              </Link>

              <Link
                href="/signup"
                className="text-sm text-[#5c515e]/70 transition hover:text-[#765477]"
              >
                Create Account
              </Link>

              <Link
                href="/profile"
                className="text-sm text-[#5c515e]/70 transition hover:text-[#765477]"
              >
                Profile
              </Link>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="my-12 h-px bg-[#765477]/10" />

        {/* BOTTOM ROW */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          {/* COPYRIGHT */}
          <div className="flex items-center gap-2 text-xs text-[#756677]/65">
            <Leaf size={14} />
            <span>
              © {new Date().getFullYear()} FLORÉA. Made with
            </span>
            <Heart
              size={13}
              className="text-[#765477]"
              fill="currentColor"
            />
            <span>for nature.</span>
          </div>

          {/* SOCIAL + EMAIL */}
          <div className="flex items-center gap-3">
            <a
              href="mailto:hello@florea.com"
              aria-label="Email FLORÉA"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/70 bg-white/50 text-[#765477] backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white"
            >
              <Mail size={15} />
            </a>

          </div>
        </div>
      </div>
    </footer>
  );
}
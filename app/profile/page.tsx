"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Mail,
  UserRound,
  LogOut,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type UserProfile = {
  email: string;
  name: string;
  provider: string;
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProfile() {
      try {
        const supabase = createClient();

        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError) {
          setError("Unable to load your profile.");
          setLoading(false);
          return;
        }

        if (!user) {
          window.location.href = "/login";
          return;
        }

        const name =
          user.user_metadata?.full_name ||
          user.user_metadata?.name ||
          user.email?.split("@")[0] ||
          "Floréa User";

        const provider =
          user.app_metadata?.provider === "google"
            ? "Google"
            : "Email";

        setProfile({
          email: user.email || "",
          name,
          provider,
        });

        setLoading(false);
      } catch {
        setError("Something went wrong while loading your profile.");
        setLoading(false);
      }
    }

    loadProfile();
  }, []);

  async function handleLogout() {
    try {
      setLoggingOut(true);

      const supabase = createClient();

      const { error: logoutError } = await supabase.auth.signOut();

      if (logoutError) {
        setError(logoutError.message);
        setLoggingOut(false);
        return;
      }

      window.location.href = "/";
    } catch {
      setError("Unable to log out. Please try again.");
      setLoggingOut(false);
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#eee5ec] text-[#241c2b]">
        <div className="flex items-center gap-3 rounded-full border border-white/60 bg-white/50 px-6 py-4 shadow-lg backdrop-blur-xl">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#765477]/20 border-t-[#765477]" />

          <span className="text-sm text-[#5c515e]">
            Loading your profile...
          </span>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#eee5ec] text-[#241c2b]">

      {/* =========================================================
          BACKGROUND ATMOSPHERE
      ========================================================= */}

      <div className="pointer-events-none fixed inset-0 overflow-hidden">

        <div className="absolute -left-32 top-10 h-112.5 w-112.5 rounded-full bg-[#c7a5c5]/35 blur-[120px]" />

        <div className="absolute -right-32 top-[20%] h-125 w-125 rounded-full bg-[#e7c9df]/70 blur-[130px]" />

        <div className="absolute -bottom-50 left-[35%] h-112.5 w-112.5 rounded-full bg-[#b89bb7]/25 blur-[120px]" />

      </div>

      {/* =========================================================
          NAVIGATION
      ========================================================= */}

      <header className="relative z-20 px-6 py-6 sm:px-10 lg:px-14">

        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/70 bg-white/55 px-5 py-3 shadow-[0_15px_50px_rgba(75,52,77,0.08)] backdrop-blur-2xl sm:px-7">

          <Link
            href="/"
            className="flex items-center gap-3"
          >

            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#765477]/10 bg-white/50 text-[#765477]">
              <Sparkles size={17} />
            </div>

            <span className="text-lg font-semibold tracking-[-0.03em]">
              FLORÉA
            </span>

          </Link>

          <Link
            href="/"
            className="group flex items-center gap-2 text-sm font-medium text-[#5c515e]/75 transition hover:text-[#765477]"
          >
            <ArrowLeft
              size={16}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />

            Back Home
          </Link>

        </div>

      </header>

      {/* =========================================================
          PROFILE CONTENT
      ========================================================= */}

      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-110px)] max-w-5xl items-center px-6 pb-12 pt-6 sm:px-10">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="w-full"
        >

          {/* Heading */}

          <div className="mb-8 text-center">

            <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#765477]/10 bg-white/45 text-[#8a6488] backdrop-blur-md">
              <UserRound size={18} />
            </div>

            <p className="mb-2 text-xs font-medium uppercase tracking-[0.22em] text-[#806280]">
              Your Account
            </p>

            <h1 className="text-4xl font-medium tracking-[-0.045em] text-[#29202e] sm:text-5xl">
              Profile
            </h1>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#5c515e]/70">
              Manage your FLORÉA account and continue your botanical journey.
            </p>

          </div>

          {/* Profile Card */}

          <div className="mx-auto max-w-2xl rounded-4xl border border-white/65 bg-white/45 p-6 shadow-[0_30px_80px_rgba(75,52,77,0.12)] backdrop-blur-2xl sm:p-8">

            {/* Avatar */}

            <div className="flex flex-col items-center">

              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#765477] text-3xl font-medium text-white shadow-[0_15px_40px_rgba(103,74,104,0.25)]">

                {profile?.name
                  ?.charAt(0)
                  .toUpperCase()}

              </div>

              <h2 className="mt-5 text-2xl font-medium text-[#332738]">
                {profile?.name}
              </h2>

              <p className="mt-1 text-sm text-[#756677]/65">
                {profile?.email}
              </p>

            </div>

            {/* Account Information */}

            <div className="mt-8 space-y-4">

              {/* Name */}

              <div className="flex items-center gap-4 rounded-2xl border border-[#765477]/10 bg-white/45 p-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#765477]/10 text-[#765477]">
                  <UserRound size={17} />
                </div>

                <div className="min-w-0">

                  <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#756677]/50">
                    Name
                  </p>

                  <p className="mt-1 truncate text-sm font-medium text-[#332738]">
                    {profile?.name}
                  </p>

                </div>

              </div>

              {/* Email */}

              <div className="flex items-center gap-4 rounded-2xl border border-[#765477]/10 bg-white/45 p-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#765477]/10 text-[#765477]">
                  <Mail size={17} />
                </div>

                <div className="min-w-0">

                  <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#756677]/50">
                    Email
                  </p>

                  <p className="mt-1 truncate text-sm font-medium text-[#332738]">
                    {profile?.email}
                  </p>

                </div>

              </div>

              {/* Login Method */}

              <div className="flex items-center gap-4 rounded-2xl border border-[#765477]/10 bg-white/45 p-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#765477]/10 text-[#765477]">
                  <ShieldCheck size={17} />
                </div>

                <div className="min-w-0">

                  <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#756677]/50">
                    Sign-in Method
                  </p>

                  <p className="mt-1 text-sm font-medium text-[#332738]">
                    {profile?.provider === "Google"
                      ? "Google Account"
                      : "Email & Password"}
                  </p>

                </div>

              </div>

            </div>

            {/* Error */}

            {error && (
              <div className="mt-5 rounded-2xl border border-red-300/40 bg-red-50/60 px-4 py-3 text-xs leading-5 text-red-700">
                {error}
              </div>
            )}

            {/* Logout Button */}

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="group mt-7 flex w-full items-center justify-center gap-3 rounded-2xl bg-[#765477] px-5 py-3.5 text-sm font-medium text-white shadow-[0_14px_35px_rgba(103,74,104,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#654565] hover:shadow-[0_18px_40px_rgba(103,74,104,0.28)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >

              {loggingOut ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />

                  Logging out...
                </>
              ) : (
                <>
                  <LogOut size={17} />

                  Log Out
                </>
              )}

            </button>

          </div>

        </motion.div>

      </section>

    </main>
  );
}
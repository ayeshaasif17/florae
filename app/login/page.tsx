"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BotanicalFlower } from "@/components/Hero";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");

  // =========================================================
  // GOOGLE LOGIN
  // =========================================================

  async function handleGoogleLogin() {
    setError("");
    setGoogleLoading(true);

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",

        options: {
          redirectTo: `${window.location.origin}/auth/callback`,

          // Force Google to show the account selection screen
          queryParams: {
            prompt: "select_account",
          },
        },
      });

      if (error) {
        setError(error.message);
        setGoogleLoading(false);
      }
    } catch {
      setError("Unable to continue with Google. Please try again.");
      setGoogleLoading(false);
    }
  }

  // =========================================================
  // EMAIL + PASSWORD LOGIN
  // =========================================================

  async function handleLogin(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");

    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    try {
      setLoading(true);

      const supabase = createClient();

      const { error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) {
        setError(loginError.message);
        return;
      }

      window.location.href = "/";
    } catch {
      setError(
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#eee5ec] text-[#241c2b]">

      {/* =========================================================
          BACKGROUND ATMOSPHERE
      ========================================================= */}

      <div className="pointer-events-none fixed inset-0 overflow-hidden">

        <div className="absolute -left-32 top-10 h-112.5 w-112.5 rounded-full bg-[#c7a5c5]/35 blur-[120px]" />

        <div className="absolute -right-32 top-[20%] h-125 w-125 rounded-full bg-[#e7c9df]/70 blur-[130px]" />

        <div className="absolute -bottom-50 left-[35%] h-112.5 w-112.5 rounded-full bg-[#b89bb7]/25 blur-[120px]" />

      </div>

      {/* =========================================================
          TOP NAVIGATION
      ========================================================= */}

      <div className="relative z-20 flex items-center justify-between px-6 py-6 sm:px-10 lg:px-14">

        <Link
          href="/"
          className="group inline-flex items-center gap-2 text-sm font-medium text-[#4b3b4d]/70 transition hover:text-[#765477]"
        >
          <ArrowLeft
            size={16}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />

          Back to Floréa
        </Link>

        <Link
          href="/"
          className="text-lg font-semibold tracking-[-0.03em] text-[#332738]"
        >
          FLORÉA
        </Link>

      </div>

      {/* =========================================================
          MAIN
      ========================================================= */}

      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-90px)] max-w-7xl items-center px-6 pb-12 pt-4 sm:px-10 lg:px-14">

        <div className="grid w-full items-center gap-12 lg:grid-cols-[0.85fr_1fr] lg:gap-20">

          {/* =====================================================
              LOGIN FORM
          ===================================================== */}

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mx-auto w-full max-w-117.5"
          >

            {/* Mobile brand */}

            <div className="mb-8 lg:hidden">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#806280]">
                FLORÉA
              </p>
            </div>

            {/* Heading */}

            <div className="mb-8">

              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#765477]/10 bg-white/40 text-[#8a6488] backdrop-blur-md">
                <Sparkles size={17} />
              </div>

              <h1 className="text-4xl font-medium tracking-[-0.045em] text-[#29202e] sm:text-5xl">
                Welcome Back
              </h1>

              <p className="mt-3 max-w-md text-sm leading-7 text-[#5c515e]/70 sm:text-[15px]">
                Continue your botanical journey and discover
                the language of flowers.
              </p>

            </div>

            {/* ===================================================
                LOGIN CARD
            =================================================== */}

            <div className="rounded-[30px] border border-white/65 bg-white/45 p-6 shadow-[0_25px_70px_rgba(75,52,77,0.12)] backdrop-blur-2xl sm:p-8">

              {/* =================================================
                  GOOGLE LOGIN BUTTON
              ================================================= */}

              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={loading || googleLoading}
                className="group flex w-full items-center justify-center gap-3 rounded-2xl border border-[#765477]/10 bg-white/65 px-5 py-3.5 text-sm font-medium text-[#332738] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
              >

                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm font-semibold shadow-sm">
                  G
                </span>

                {googleLoading
                  ? "Connecting to Google..."
                  : "Continue with Google"}

                {!googleLoading && (
                  <ArrowRight
                    size={15}
                    className="ml-auto text-[#8d6b8b] transition-transform duration-300 group-hover:translate-x-1"
                  />
                )}

                {googleLoading && (
                  <span className="ml-auto h-4 w-4 animate-spin rounded-full border-2 border-[#765477]/20 border-t-[#765477]" />
                )}

              </button>

              {/* Divider */}

              <div className="my-7 flex items-center gap-4">

                <div className="h-px flex-1 bg-[#765477]/10" />

                <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#756677]/45">
                  Or continue with email
                </span>

                <div className="h-px flex-1 bg-[#765477]/10" />

              </div>

              {/* =================================================
                  EMAIL LOGIN FORM
              ================================================= */}

              <form onSubmit={handleLogin}>

                {/* Email */}

                <div>

                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-medium text-[#4b3b4d]"
                  >
                    Email
                  </label>

                  <div className="relative">

                    <Mail
                      size={16}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#967598]"
                    />

                    <input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      value={email}
                      onChange={(event) =>
                        setEmail(event.target.value)
                      }
                      disabled={loading || googleLoading}
                      className="w-full rounded-2xl border border-[#765477]/10 bg-white/55 py-3.5 pl-11 pr-4 text-sm text-[#332738] outline-none transition-all placeholder:text-[#8a7c8b]/55 focus:border-[#9a7398]/40 focus:bg-white/80 focus:ring-4 focus:ring-[#a77aa4]/10 disabled:cursor-not-allowed disabled:opacity-60"
                    />

                  </div>

                </div>

                {/* Password */}

                <div className="mt-5">

                  <div className="mb-2 flex items-center justify-between">

                    <label
                      htmlFor="password"
                      className="block text-xs font-medium text-[#4b3b4d]"
                    >
                      Password
                    </label>

                    <button
                      type="button"
                      className="text-[11px] font-medium text-[#765477] transition hover:text-[#563b57]"
                    >
                      Forgot password?
                    </button>

                  </div>

                  <div className="relative">

                    <LockKeyhole
                      size={16}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#967598]"
                    />

                    <input
                      id="password"
                      type={
                        showPassword
                          ? "text"
                          : "password"
                      }
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      value={password}
                      onChange={(event) =>
                        setPassword(event.target.value)
                      }
                      disabled={loading || googleLoading}
                      className="w-full rounded-2xl border border-[#765477]/10 bg-white/55 py-3.5 pl-11 pr-12 text-sm text-[#332738] outline-none transition-all placeholder:text-[#8a7c8b]/55 focus:border-[#9a7398]/40 focus:bg-white/80 focus:ring-4 focus:ring-[#a77aa4]/10 disabled:cursor-not-allowed disabled:opacity-60"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      disabled={loading || googleLoading}
                      aria-label={
                        showPassword
                          ? "Hide password"
                          : "Show password"
                      }
                      className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#8e708d] transition hover:bg-[#765477]/10 disabled:cursor-not-allowed"
                    >
                      {showPassword ? (
                        <EyeOff size={16} />
                      ) : (
                        <Eye size={16} />
                      )}
                    </button>

                  </div>

                </div>

                {/* =================================================
                    ERROR MESSAGE
                ================================================= */}

                {error && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: -5,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    className="mt-5 rounded-2xl border border-red-300/40 bg-red-50/60 px-4 py-3 text-xs leading-5 text-red-700"
                  >
                    {error}
                  </motion.div>
                )}

                {/* =================================================
                    LOGIN BUTTON
                ================================================= */}

                <button
                  type="submit"
                  disabled={loading || googleLoading}
                  className="group mt-6 flex w-full items-center justify-center gap-3 rounded-2xl bg-[#765477] px-5 py-3.5 text-sm font-medium text-white shadow-[0_14px_35px_rgba(103,74,104,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#654565] hover:shadow-[0_18px_40px_rgba(103,74,104,0.28)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >

                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />

                      Logging in...
                    </>
                  ) : (
                    <>
                      Login

                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1">
                        <ArrowRight size={15} />
                      </span>
                    </>
                  )}

                </button>

              </form>

              {/* =================================================
                  SIGNUP LINK
              ================================================= */}

              <p className="mt-6 text-center text-xs text-[#665b68]/70">

                Don't have an account?{" "}

                <Link
                  href="/signup"
                  className="font-medium text-[#765477] transition hover:text-[#563b57]"
                >
                  Create Account
                </Link>

              </p>

            </div>

            {/* Bottom text */}

            <p className="mt-6 text-center text-[10px] uppercase tracking-[0.16em] text-[#756677]/35">
              Welcome back to your botanical journey
            </p>

          </motion.div>

          {/* =====================================================
              BOTANICAL VISUAL
          ===================================================== */}

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="hidden lg:block"
          >

            <div className="relative mx-auto aspect-[0.9/1] max-w-140 overflow-hidden rounded-[42px] border border-white/60 bg-white/20 p-8 shadow-[0_30px_90px_rgba(75,52,77,0.13)] backdrop-blur-xl">

              {/* Glow */}

              <div className="absolute left-1/2 top-1/2 h-[65%] w-[65%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d6afd2]/30 blur-[80px]" />

              {/* Orbit 1 */}

              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 35,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#765477]/10"
              />

              {/* Orbit 2 */}

              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 45,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute -bottom-28 -left-24 h-72 w-72 rounded-full border border-[#765477]/10"
              />

              {/* =================================================
                  FLORÉA HERO FLOWER
              ================================================= */}

              <div className="absolute inset-0 flex items-center justify-center">

                <motion.div
                  animate={{
                    y: [0, -10, 0],
                    rotate: [-1, 1, -1],
                  }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative h-107.5 w-90"
                >

                  <BotanicalFlower />

                </motion.div>

              </div>

              {/* =================================================
                  FLOATING CARD
              ================================================= */}

              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-7 left-7 rounded-2xl border border-white/60 bg-white/55 px-4 py-3 shadow-[0_15px_40px_rgba(75,52,77,0.1)] backdrop-blur-xl"
              >

                <p className="text-[9px] uppercase tracking-[0.18em] text-[#756677]/60">
                  Welcome
                </p>

                <p className="mt-1 text-sm font-medium text-[#795679]">
                  Back to Nature
                </p>

              </motion.div>

              {/* =================================================
                  BADGE
              ================================================= */}

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute right-7 top-7 rounded-full border border-white/50 bg-[#352839]/75 px-4 py-2 text-[9px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-xl"
              >
                FLORÉA • Explore
              </motion.div>

            </div>

          </motion.div>

        </div>

      </section>

    </main>
  );
}
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { LogIn, LogOut } from "lucide-react";

export default function AuthButtons() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();

    async function checkUser() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      setLoggedIn(!!session);
      setLoading(false);
    }

    checkUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setLoggedIn(!!session);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function handleLogout() {
    try {
      setLoading(true);

      const supabase = createClient();

      const { error } = await supabase.auth.signOut();

      if (error) {
        console.error("Logout error:", error);
        return;
      }

      setLoggedIn(false);

      window.location.href = "/";
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="h-10 w-24 animate-pulse rounded-full bg-white/20" />
    );
  }

  return (
    <div className="flex items-center gap-3">
      {/* LOGIN BUTTON */}
      <Link
        href="/login"
        className="group inline-flex items-center gap-2 rounded-full border border-[#765477]/15 bg-white/50 px-5 py-2.5 text-sm font-medium text-[#4b3b4d] shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/80 hover:shadow-md"
      >
        <LogIn
          size={15}
          className="transition-transform duration-300 group-hover:-translate-x-0.5"
        />

        Login
      </Link>

      {/* LOGOUT BUTTON */}
      {loggedIn && (
        <button
          type="button"
          onClick={handleLogout}
          disabled={loading}
          className="group inline-flex items-center gap-2 rounded-full bg-[#765477] px-5 py-2.5 text-sm font-medium text-white shadow-[0_10px_25px_rgba(103,74,104,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#654565] hover:shadow-[0_14px_30px_rgba(103,74,104,0.25)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <LogOut
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-0.5"
          />

          {loading ? "Logging out..." : "Logout"}
        </button>
      )}
    </div>
  );
}
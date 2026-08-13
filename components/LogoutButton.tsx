"use client";

import { useState } from "react";
import { LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function LogoutButton() {
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    try {
      setLoading(true);

      const supabase = createClient();

      const { error } = await supabase.auth.signOut();

      if (error) {
        console.error("Logout error:", error);
        setLoading(false);
        return;
      }

      window.location.href = "/login";
    } catch (error) {
      console.error("Logout error:", error);
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loading}
      className="group inline-flex items-center gap-2 rounded-full border border-[#765477]/10 bg-white/60 px-4 py-2 text-sm font-medium text-[#4b3b4d] shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#765477] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
    >
      <LogOut
        size={16}
        className="transition-transform duration-300 group-hover:-translate-x-0.5"
      />

      {loading ? "Logging out..." : "Logout"}
    </button>
  );
}
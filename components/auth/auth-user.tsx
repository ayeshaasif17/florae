"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type User = {
  id: string;
  email?: string;
  user_metadata?: {
    full_name?: string;
  };
};

export default function AuthUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();

    async function getUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setUser(user);
      setLoading(false);
    }

    getUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  if (loading) {
    return null;
  }

  if (!user) {
    return (
      <div className="text-sm text-[#765477]">
        Not logged in
      </div>
    );
  }

  const name =
    user.user_metadata?.full_name ||
    user.email?.split("@")[0] ||
    "Explorer";

  return (
    <div className="rounded-full border border-white/60 bg-white/50 px-4 py-2 text-sm text-[#4b3b4d] backdrop-blur-xl">
      Welcome, {name}
    </div>
  );
}
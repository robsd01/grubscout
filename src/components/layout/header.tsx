"use client";

import Link from "next/link";
import { BRAND } from "@/lib/constants";

export function Header() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between bg-charcoal px-5 py-3">
      <Link href="/discover" className="flex items-center gap-2">
        <span className="text-xl">🔥</span>
        <span className="text-lg font-extrabold text-white">
          {BRAND.name}
        </span>
      </Link>

      <div className="flex items-center gap-3">
        {/* Points badge */}
        <Link
          href="/rewards"
          className="flex items-center gap-1 rounded-full bg-gold/15 px-3 py-1"
        >
          <span className="text-xs">🏆</span>
          <span className="text-sm font-extrabold text-gold">0</span>
        </Link>

        {/* Profile */}
        <Link
          href="/profile"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10"
        >
          <span className="text-sm">👤</span>
        </Link>
      </div>
    </header>
  );
}

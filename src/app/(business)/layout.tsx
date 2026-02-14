import Link from "next/link";
import { BRAND } from "@/lib/constants";

export default function BusinessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <header className="sticky top-0 z-50 flex items-center justify-between bg-charcoal px-5 py-3">
        <Link href="/dashboard" className="flex items-center gap-2">
          <span className="text-xl">🔥</span>
          <span className="text-lg font-extrabold text-white">
            {BRAND.name}
          </span>
          <span className="rounded-md bg-fire/20 px-2 py-0.5 text-xs font-bold text-fire">
            Business
          </span>
        </Link>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}

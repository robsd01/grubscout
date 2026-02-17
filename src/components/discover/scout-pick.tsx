import Link from "next/link";
import type { Truck } from "@/lib/types";
import { Card } from "@/components/ui/card";

interface ScoutPickProps {
  trucks: Truck[];
}

function generateReason(truck: Truck): string {
  return `Top-rated ${truck.cuisine} nearby — ${truck.rating} stars from ${truck.review_count} reviews`;
}

export function ScoutPick({ trucks }: ScoutPickProps) {
  if (trucks.length === 0) return null;

  const openTrucks = trucks.filter((t) => t.status === "open");
  const pool = openTrucks.length > 0 ? openTrucks : trucks;
  const pick = pool.reduce((best, t) => (t.rating > best.rating ? t : best));

  return (
    <Link href={`/truck/${pick.id}`}>
      <Card className="transition-shadow hover:shadow-md">
        <p className="mb-2 text-[10px] font-extrabold tracking-widest text-fire uppercase">
          ⭐ Today&apos;s Scout Pick
        </p>
        <div className="flex items-center gap-3">
          <span className="text-3xl">{pick.emoji}</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-extrabold text-charcoal">
              {pick.name}
            </p>
            <p className="text-xs text-charcoal/50">
              {pick.cuisine} · ⭐ {pick.rating} ({pick.review_count})
            </p>
          </div>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-charcoal/60">
          {generateReason(pick)}
        </p>
      </Card>
    </Link>
  );
}

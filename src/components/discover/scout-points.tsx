import Link from "next/link";
import { Card } from "@/components/ui/card";
import { LOYALTY_LEVELS } from "@/lib/constants";

const MOCK_POINTS = 385;

export function ScoutPoints() {
  const currentLevel =
    [...LOYALTY_LEVELS].reverse().find((l) => MOCK_POINTS >= l.min) ??
    LOYALTY_LEVELS[0];
  const nextLevel = LOYALTY_LEVELS.find((l) => l.min > MOCK_POINTS);
  const ptsToNext = nextLevel ? nextLevel.min - MOCK_POINTS : 0;
  const progressPct = nextLevel
    ? ((MOCK_POINTS - currentLevel.min) / (nextLevel.min - currentLevel.min)) *
      100
    : 100;

  return (
    <Card>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">🏆</span>
          <div>
            <p className="text-sm font-extrabold text-charcoal">
              {MOCK_POINTS} pts
            </p>
            <p className="text-[11px] text-charcoal/50">
              {currentLevel.name}
              {nextLevel && ` · ${ptsToNext} pts to ${nextLevel.name}`}
            </p>
          </div>
        </div>
        <Link
          href="/rewards"
          className="text-xs font-semibold text-fire"
        >
          View →
        </Link>
      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-charcoal/5">
        <div
          className="h-full rounded-full bg-gradient-to-r from-gold to-fire transition-all"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </Card>
  );
}

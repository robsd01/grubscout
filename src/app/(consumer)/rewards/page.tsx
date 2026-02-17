import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { REWARDS, LOYALTY_LEVELS, POINT_RULES } from "@/lib/constants";

const MOCK_POINTS = 385;
const MOCK_LEVEL = "Explorer";
const NEXT_LEVEL_MIN = 500;
const NEXT_LEVEL_NAME = "Foodie";
const PROGRESS = Math.min((MOCK_POINTS / NEXT_LEVEL_MIN) * 100, 100);

const CHALLENGES = [
  {
    title: "Try 3 New Trucks",
    desc: "Visit 3 trucks you've never been to",
    progress: "1/3",
    reward: "+150 pts",
    icon: "🗺️",
  },
  {
    title: "Weekday Warrior",
    desc: "Visit a truck Mon-Thu",
    progress: "0/1",
    reward: "+50 pts",
    icon: "💪",
  },
  {
    title: "Social Scout",
    desc: "Share a truck with a friend",
    progress: "0/1",
    reward: "+75 pts",
    icon: "👫",
  },
  {
    title: "Review Crew",
    desc: "Leave 2 reviews this week",
    progress: "1/2",
    reward: "+100 pts",
    icon: "✍️",
  },
];

export default function RewardsPage() {
  const currentLevel = LOYALTY_LEVELS.find((l) => l.name === MOCK_LEVEL);

  return (
    <div className="px-5 py-6 pb-28">
      {/* Header */}
      <div className="py-6 text-center">
        <div className="mb-2 text-5xl">🏆</div>
        <h1 className="text-[26px] font-black text-charcoal">
          {MOCK_POINTS} Points
        </h1>
        <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-4 py-1.5 text-sm font-bold text-fire-dark">
          {currentLevel?.icon} {MOCK_LEVEL}
        </div>
        <div className="mx-auto mt-4 h-2 max-w-[280px] overflow-hidden rounded-full bg-charcoal/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-gold to-fire"
            style={{ width: `${PROGRESS}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-charcoal/40">
          {NEXT_LEVEL_MIN - MOCK_POINTS} points to {NEXT_LEVEL_NAME}
        </p>
      </div>

      {/* Weekly Challenges */}
      <Card className="mb-4">
        <h2 className="mb-1 text-base font-extrabold text-charcoal">
          🎯 Weekly Challenges
        </h2>
        <p className="-mt-0.5 mb-3.5 text-xs text-charcoal/40">
          Resets every Monday
        </p>
        {CHALLENGES.map((c, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 py-3 ${
              i < CHALLENGES.length - 1 ? "border-b border-charcoal/5" : ""
            }`}
          >
            <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl bg-charcoal/5 text-xl">
              {c.icon}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-charcoal">{c.title}</p>
              <p className="mt-0.5 text-xs text-charcoal/40">{c.desc}</p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-[13px] font-bold text-fire">{c.reward}</p>
              <p className="text-[11px] text-charcoal/40">{c.progress}</p>
            </div>
          </div>
        ))}
      </Card>

      {/* Redeem Rewards */}
      <Card className="mb-4">
        <h2 className="mb-3 text-base font-extrabold text-charcoal">
          🎁 Redeem Rewards
        </h2>
        <div className="grid grid-cols-2 gap-2.5">
          {REWARDS.map((r, i) => {
            const available = MOCK_POINTS >= r.cost;
            return (
              <div
                key={i}
                className={`rounded-2xl p-3.5 text-center ${
                  available
                    ? "border-[1.5px] border-fire/20 bg-fire/[0.04]"
                    : "border border-charcoal/10 bg-charcoal/5 opacity-50"
                }`}
              >
                <div className="mb-1.5 text-[28px]">{r.icon}</div>
                <p className="mb-1 text-[13px] font-bold text-charcoal">
                  {r.name}
                </p>
                <span
                  className={`inline-block rounded-lg px-2.5 py-0.5 text-xs font-bold text-white ${
                    available ? "bg-fire" : "bg-charcoal/40"
                  }`}
                >
                  {r.cost} pts
                </span>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Scout Levels */}
      <Card className="mb-4">
        <h2 className="mb-3 text-base font-extrabold text-charcoal">
          📈 Scout Levels
        </h2>
        {LOYALTY_LEVELS.map((l, i) => {
          const isCurrent = l.name === MOCK_LEVEL;
          const isLocked = l.min > MOCK_POINTS;
          return (
            <div
              key={i}
              className={`flex items-center gap-3 py-3 ${
                i < LOYALTY_LEVELS.length - 1
                  ? "border-b border-charcoal/5"
                  : ""
              } ${isLocked ? "opacity-40" : ""}`}
            >
              <span className="text-[28px]">{l.icon}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[15px] font-extrabold text-charcoal">
                    {l.name}
                  </span>
                  {isCurrent && (
                    <Badge variant="success" className="text-[10px]">
                      CURRENT
                    </Badge>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-charcoal/40">{l.perks}</p>
              </div>
              <span className="text-xs font-bold text-charcoal/40">
                {l.min}+ pts
              </span>
            </div>
          );
        })}
      </Card>

      {/* How to Earn */}
      <Card>
        <h2 className="mb-3 text-base font-extrabold text-charcoal">
          💡 How to Earn Points
        </h2>
        {POINT_RULES.map((rule, i) => (
          <div
            key={i}
            className={`flex items-center justify-between py-2.5 ${
              i < POINT_RULES.length - 1 ? "border-b border-charcoal/5" : ""
            }`}
          >
            <span className="text-sm font-medium text-charcoal/60">
              {rule.icon} {rule.action}
            </span>
            <span className="text-[13px] font-bold text-fire">
              +{rule.points} pts
            </span>
          </div>
        ))}
      </Card>
    </div>
  );
}

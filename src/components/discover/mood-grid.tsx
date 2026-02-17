"use client";

import { useState } from "react";
import { MOODS } from "@/lib/constants";

interface MoodGridProps {
  activeMood: string | null;
  onSelectMood: (id: string | null) => void;
}

export function MoodGrid({ activeMood, onSelectMood }: MoodGridProps) {
  const [expanded, setExpanded] = useState(false);

  const activeMoodData = activeMood
    ? MOODS.find((m) => m.id === activeMood)
    : null;

  function handleSelect(id: string) {
    onSelectMood(activeMood === id ? null : id);
    setExpanded(false);
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="flex w-full items-center justify-between rounded-xl bg-charcoal/5 px-4 py-3 transition-colors hover:bg-charcoal/10"
      >
        {activeMoodData ? (
          <span className="flex items-center gap-2 text-sm font-semibold text-fire">
            <span className="text-lg">{activeMoodData.icon}</span>
            {activeMoodData.label}
          </span>
        ) : (
          <span className="text-sm font-semibold text-charcoal/60">
            What are you craving?
          </span>
        )}
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className={`text-charcoal/40 transition-transform ${expanded ? "rotate-180" : ""}`}
        >
          <path
            d="M4 6L8 10L12 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {expanded && (
        <div className="mt-2 grid grid-cols-4 gap-2">
          {MOODS.map((mood) => {
            const isActive = activeMood === mood.id;
            return (
              <button
                key={mood.id}
                type="button"
                onClick={() => handleSelect(mood.id)}
                className={`flex flex-col items-center gap-1 rounded-xl px-1 py-2.5 text-center transition-colors ${
                  isActive
                    ? "border border-fire bg-fire/10"
                    : "border border-transparent bg-charcoal/5 hover:bg-charcoal/10"
                }`}
              >
                <span className="text-xl">{mood.icon}</span>
                <span className="text-[10px] font-semibold leading-tight text-charcoal/70">
                  {mood.label}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

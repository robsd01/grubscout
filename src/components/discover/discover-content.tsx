"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import type { Truck } from "@/lib/types";
import { CUISINE_FILTERS } from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { Chip } from "@/components/ui/chip";
import { TruckCard } from "@/components/truck/truck-card";
import { MoodGrid } from "@/components/discover/mood-grid";
import { ScoutPick } from "@/components/discover/scout-pick";
import { ScoutPoints } from "@/components/discover/scout-points";

const DiscoverMap = dynamic(
  () =>
    import("@/components/discover/discover-map").then((mod) => mod.DiscoverMap),
  { ssr: false },
);

interface DiscoverContentProps {
  trucks: Truck[];
}

export function DiscoverContent({ trucks }: DiscoverContentProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeMood, setActiveMood] = useState<string | null>(null);
  const [activeCuisine, setActiveCuisine] = useState("All");

  const filtered = useMemo(() => {
    let results = trucks;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.cuisine.toLowerCase().includes(q) ||
          t.tags.some((tag) => tag.toLowerCase().includes(q)),
      );
    }

    if (activeMood) {
      results = results.filter((t) => t.moods.includes(activeMood));
    }

    if (activeCuisine !== "All") {
      results = results.filter(
        (t) =>
          t.cuisine.toLowerCase().includes(activeCuisine.toLowerCase()) ||
          t.tags.some(
            (tag) => tag.toLowerCase() === activeCuisine.toLowerCase(),
          ),
      );
    }

    return results;
  }, [trucks, searchQuery, activeMood, activeCuisine]);

  const hasFilters =
    searchQuery.trim() !== "" || activeMood !== null || activeCuisine !== "All";

  function clearFilters() {
    setSearchQuery("");
    setActiveMood(null);
    setActiveCuisine("All");
  }

  return (
    <div className="flex flex-col gap-4">
      <Input
        icon="🔍"
        placeholder="Search trucks, cuisines, or tags..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 scrollbar-hide">
        {CUISINE_FILTERS.map((cuisine) => (
          <Chip
            key={cuisine}
            label={cuisine}
            active={activeCuisine === cuisine}
            onClick={() => setActiveCuisine(cuisine)}
          />
        ))}
      </div>

      <MoodGrid activeMood={activeMood} onSelectMood={setActiveMood} />

      <DiscoverMap trucks={filtered} />

      <ScoutPick trucks={filtered} />

      <ScoutPoints />

      <div className="flex items-center justify-between">
        <h2 className="text-sm font-extrabold text-charcoal">
          Nearby{" "}
          <span className="font-semibold text-charcoal/50">
            ({filtered.length})
          </span>
        </h2>
        {hasFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-semibold text-fire"
          >
            Clear Filters
          </button>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="-mx-5">
          {filtered.map((truck) => (
            <TruckCard key={truck.id} truck={truck} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 py-12 text-center">
          <span className="text-4xl">🔍</span>
          <p className="text-sm font-semibold text-charcoal/50">
            No trucks match your filters
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="rounded-full bg-fire px-4 py-2 text-xs font-bold text-white"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}

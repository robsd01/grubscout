"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import type { Truck, MenuItem, Special, Review } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const TruckHeroMap = dynamic(
  () =>
    import("@/components/truck/truck-hero-map").then(
      (mod) => mod.TruckHeroMap,
    ),
  { ssr: false },
);

type Tab = "menu" | "deals" | "reviews" | "info";

interface TruckDetailContentProps {
  truck: Truck;
  menuItems: MenuItem[];
  specials: Special[];
  reviews: Review[];
}

export function TruckDetailContent({
  truck,
  menuItems,
  specials,
  reviews,
}: TruckDetailContentProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>("menu");
  const isOpen = truck.status === "open";

  const tabs: { key: Tab; label: string }[] = [
    { key: "menu", label: "📋 Menu" },
    { key: "deals", label: "🔥 Deals" },
    { key: "reviews", label: "⭐ Reviews" },
    { key: "info", label: "ℹ️ Info" },
  ];

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-cream">
      {/* Hero */}
      <div className="relative h-[200px] bg-gradient-to-br from-charcoal via-night to-steel">
        {truck.latitude != null && truck.longitude != null ? (
          <TruckHeroMap
            latitude={truck.latitude}
            longitude={truck.longitude}
          />
        ) : null}
        <button
          onClick={() => router.back()}
          className="absolute top-4 left-4 z-10 flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 text-xl shadow-sm backdrop-blur-sm"
        >
          ←
        </button>
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-[80px] drop-shadow-lg">
          {truck.emoji}
        </span>
      </div>

      {/* Content */}
      <div className="relative -mt-8 px-5 pb-24">
        {/* Info Card */}
        <Card className="mb-4">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-black tracking-tight text-charcoal">
                {truck.name}
              </h1>
              <p className="mt-1 text-sm font-medium text-charcoal/40">
                {truck.cuisine} · {truck.price_range}
              </p>
            </div>
            <Badge variant={isOpen ? "success" : "default"}>
              {isOpen ? "● Open" : "Closed"}
            </Badge>
          </div>

          {truck.description && (
            <p className="mt-3 text-sm leading-relaxed text-charcoal/60">
              {truck.description}
            </p>
          )}

          <div className="mt-3 flex items-center gap-3.5 text-sm text-charcoal/60">
            <span>
              <span className="font-bold text-gold">★ {truck.rating}</span> (
              {truck.review_count})
            </span>
            {truck.avg_wait && isOpen && <span>⏱ ~{truck.avg_wait}</span>}
          </div>

          <Button size="lg" className="mt-4 w-full">
            🤍 Follow This Truck
          </Button>

          <div className="mt-3 flex gap-2.5">
            {truck.latitude != null && truck.longitude != null && (
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${truck.latitude},${truck.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 flex-col items-center gap-1.5 rounded-xl bg-charcoal/5 py-3 text-charcoal/70 transition-colors hover:bg-charcoal/10"
              >
                <span className="text-xl">🗺️</span>
                <span className="text-xs font-semibold">Directions</span>
              </a>
            )}
            {truck.phone && (
              <a
                href={`tel:${truck.phone}`}
                className="flex flex-1 flex-col items-center gap-1.5 rounded-xl bg-charcoal/5 py-3 text-charcoal/70 transition-colors hover:bg-charcoal/10"
              >
                <span className="text-xl">📞</span>
                <span className="text-xs font-semibold">Call</span>
              </a>
            )}
            <button
              disabled
              className="flex flex-1 cursor-not-allowed flex-col items-center gap-1.5 rounded-xl bg-charcoal/5 py-3 text-charcoal/30"
            >
              <span className="text-xl">📶</span>
              <span className="text-xs font-semibold">Join WiFi</span>
            </button>
          </div>
        </Card>

        {/* Tab Bar */}
        <div className="mb-4 flex border-b-2 border-charcoal/10">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 py-2.5 text-xs font-bold transition-colors ${
                activeTab === tab.key
                  ? "border-b-2 border-fire text-fire"
                  : "text-charcoal/40"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "menu" && <MenuTab menuItems={menuItems} />}
        {activeTab === "deals" && <DealsTab specials={specials} />}
        {activeTab === "reviews" && (
          <ReviewsTab truck={truck} reviews={reviews} />
        )}
        {activeTab === "info" && <InfoTab truck={truck} />}
      </div>
    </div>
  );
}

function MenuTab({ menuItems }: { menuItems: MenuItem[] }) {
  return (
    <Card>
      {menuItems.map((item, i) => (
        <div
          key={item.id}
          className={`flex items-center justify-between py-3.5 ${
            i < menuItems.length - 1 ? "border-b border-charcoal/5" : ""
          }`}
        >
          <div>
            <span className="text-[15px] font-semibold text-charcoal">
              {item.name}
            </span>
            {item.popular && (
              <Badge variant="warning" className="ml-2">
                🔥 Popular
              </Badge>
            )}
          </div>
          <span className="text-[15px] font-bold text-fire">
            ${item.price.toFixed(2)}
          </span>
        </div>
      ))}
      {menuItems.length === 0 && (
        <p className="py-5 text-center text-sm text-charcoal/40">
          No menu items yet
        </p>
      )}
    </Card>
  );
}

function DealsTab({ specials }: { specials: Special[] }) {
  if (specials.length === 0) {
    return (
      <Card>
        <p className="py-5 text-center text-sm text-charcoal/40">
          No active deals right now
        </p>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-2.5">
      {specials.map((special) => (
        <Card key={special.id}>
          <div className="rounded-2xl border border-fire/10 bg-gradient-to-br from-fire/[0.03] to-gold/[0.06] p-3.5">
            <h3 className="text-[15px] font-bold text-charcoal">
              {special.title}
            </h3>
            {special.description && (
              <p className="mt-1 text-sm leading-relaxed text-charcoal/60">
                {special.description}
              </p>
            )}
            {special.code && (
              <span className="mt-2 inline-block rounded-lg bg-fire px-3 py-1 text-xs font-bold tracking-wider text-white">
                CODE: {special.code}
              </span>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
}

function ReviewsTab({
  truck,
  reviews,
}: {
  truck: Truck;
  reviews: Review[];
}) {
  return (
    <Card>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="text-[32px] font-black text-charcoal">
            {truck.rating}{" "}
            <span className="text-base text-gold">★</span>
          </div>
          <p className="text-xs text-charcoal/40">
            {truck.review_count} review{truck.review_count !== 1 ? "s" : ""}
          </p>
        </div>
        <Button size="sm">✍️ Write Review</Button>
      </div>

      {reviews.length > 0 ? (
        reviews.map((review) => (
          <div
            key={review.id}
            className="border-t border-charcoal/5 py-3.5"
          >
            <div className="mb-1.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-charcoal/5 text-sm font-bold text-charcoal/60">
                  {review.user_id.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-bold text-charcoal">
                    User {review.user_id.slice(-4)}
                  </p>
                  <p className="text-[11px] text-charcoal/40">
                    {new Date(review.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <span className="text-sm font-bold text-gold">
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </span>
            </div>
            {review.text && (
              <p className="text-sm leading-relaxed text-charcoal/60">
                {review.text}
              </p>
            )}
            <p className="mt-2 text-xs text-charcoal/40">
              👍 Helpful ({review.helpful_count})
            </p>
          </div>
        ))
      ) : (
        <div className="border-t border-charcoal/5 py-8 text-center">
          <p className="text-4xl">⭐</p>
          <p className="mt-2 text-sm font-semibold text-charcoal/50">
            No reviews yet — be the first!
          </p>
        </div>
      )}
    </Card>
  );
}

function InfoTab({ truck }: { truck: Truck }) {
  const infoRows = [
    { icon: "🕐", label: "Hours", value: truck.hours },
    { icon: "📞", label: "Phone", value: truck.phone },
    { icon: "⏱", label: "Avg Wait", value: truck.avg_wait },
  ].filter((row) => row.value);

  return (
    <Card>
      {infoRows.map((row, i) => (
        <div
          key={row.label}
          className={`flex items-center gap-2.5 ${
            i < infoRows.length - 1 ? "mb-3" : ""
          }`}
        >
          <span className="text-lg">{row.icon}</span>
          <div>
            <p className="text-sm font-semibold text-charcoal">{row.label}</p>
            <p className="text-sm text-charcoal/40">{row.value}</p>
          </div>
        </div>
      ))}
      {infoRows.length === 0 && (
        <p className="py-5 text-center text-sm text-charcoal/40">
          No info available
        </p>
      )}
    </Card>
  );
}

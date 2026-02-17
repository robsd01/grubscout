"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Truck } from "@/lib/types";

const TABS = ["Overview", "Messaging", "Analytics"] as const;
type Tab = (typeof TABS)[number];

const STAT_CARDS = [
  { color: "fire", value: "47", label: "WiFi Captures" },
  { color: "mint", value: "312", label: "Phone Numbers" },
  { color: "gold", value: "1.2K", label: "Map Views" },
  { color: "steel", value: "89%", label: "Engagement" },
] as const;

const REVENUE_DATA = [45, 62, 58, 78, 85, 92, 88, 105, 112, 98, 125, 140];
const REVENUE_MAX = Math.max(...REVENUE_DATA);

const CAMPAIGNS = [
  {
    name: "Tuesday Brisket Deal",
    sent: 245,
    opened: 189,
    redeemed: 47,
    status: "active" as const,
  },
  {
    name: "Weekend Popup Alert",
    sent: 312,
    opened: 228,
    redeemed: 62,
    status: "scheduled" as const,
  },
  {
    name: "New Menu Launch",
    sent: 180,
    opened: 142,
    redeemed: 38,
    status: "completed" as const,
  },
];

const WIFI_STATS = [
  { value: "4,812", label: "Captures", change: "+18%" },
  { value: "3,294", label: "Unique", change: "+12%" },
  { value: "42%", label: "Return", change: "+5%" },
];

const ROUTER_STATS = [
  { value: "4/5", label: "Online" },
  { value: "98.2%", label: "Uptime" },
  { value: "4G+", label: "Signal" },
];

const PLANS = [
  {
    name: "Starter",
    price: "$49/mo",
    features: "GPS, map listing, WiFi capture",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$99/mo",
    features: "+ SMS campaigns, specials, analytics",
    highlighted: true,
  },
  {
    name: "Pro",
    price: "$199/mo",
    features: "Unlimited SMS, priority, API access",
    highlighted: false,
  },
];

const STATUS_STYLES: Record<string, string> = {
  active: "bg-mint/15 text-mint",
  scheduled: "bg-gold/15 text-gold",
  completed: "bg-charcoal/5 text-charcoal/40",
};

interface DashboardContentProps {
  openTrucks: Truck[];
}

export function DashboardContent({ openTrucks }: DashboardContentProps) {
  const [tab, setTab] = useState<Tab>("Overview");

  return (
    <>
      {/* Tabs */}
      <div className="mb-4 flex border-b-2 border-charcoal/10">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 pb-3 text-sm font-bold transition-colors ${
              tab === t
                ? "border-b-2 border-fire text-fire"
                : "text-charcoal/40"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {tab === "Overview" && (
        <>
          <div className="mb-4 grid grid-cols-2 gap-2.5">
            {STAT_CARDS.map((stat, i) => (
              <div
                key={i}
                className={`rounded-[14px] border p-4 bg-${stat.color}/[0.04] border-${stat.color}/[0.12]`}
              >
                <p
                  className={`text-[28px] font-black tracking-tight text-${stat.color}`}
                >
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-semibold text-charcoal/40">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <Card className="mb-4">
            <h2 className="mb-3 text-base font-extrabold text-charcoal">
              Active Fleet
            </h2>
            {openTrucks.length === 0 ? (
              <p className="py-4 text-center text-sm text-charcoal/40">
                No trucks currently open
              </p>
            ) : (
              openTrucks.map((truck) => (
                <div
                  key={truck.id}
                  className="flex items-center justify-between border-b border-charcoal/5 py-2.5 last:border-b-0"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">{truck.emoji}</span>
                    <div>
                      <p className="text-sm font-bold text-charcoal">
                        {truck.name}
                      </p>
                      <p className="text-xs text-charcoal/40">
                        {truck.cuisine}
                      </p>
                    </div>
                  </div>
                  <Badge variant="success">📶 Open</Badge>
                </div>
              ))
            )}
          </Card>

          <Card>
            <h2 className="mb-3 text-base font-extrabold text-charcoal">
              Monthly Revenue
            </h2>
            <div className="mt-2 flex h-[100px] items-end gap-1.5">
              {REVENUE_DATA.map((v, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-t-md ${
                    i === REVENUE_DATA.length - 1
                      ? "bg-gradient-to-b from-fire to-fire-dark"
                      : "bg-fire/15"
                  }`}
                  style={{ height: `${(v / REVENUE_MAX) * 100}%` }}
                />
              ))}
            </div>
            <div className="mt-2 flex justify-between">
              <span className="text-[11px] text-charcoal/40">Jan</span>
              <span className="text-[11px] text-charcoal/40">Dec</span>
            </div>
          </Card>
        </>
      )}

      {/* Messaging Tab */}
      {tab === "Messaging" && (
        <Card>
          <h2 className="mb-3 text-base font-extrabold text-charcoal">
            SMS Campaigns
          </h2>
          {CAMPAIGNS.map((c, i) => (
            <div
              key={i}
              className={`py-3.5 ${
                i < CAMPAIGNS.length - 1 ? "border-b border-charcoal/5" : ""
              }`}
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-bold text-charcoal">
                  {c.name}
                </span>
                <span
                  className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${STATUS_STYLES[c.status]}`}
                >
                  {c.status}
                </span>
              </div>
              <div className="flex gap-5 text-xs text-charcoal/40">
                <span>
                  Sent:{" "}
                  <strong className="text-charcoal/60">{c.sent}</strong>
                </span>
                <span>
                  Opened:{" "}
                  <strong className="text-charcoal/60">{c.opened}</strong>
                </span>
                <span>
                  Redeemed:{" "}
                  <strong className="text-fire">{c.redeemed}</strong>
                </span>
              </div>
            </div>
          ))}
          <Button className="mt-4 w-full bg-gradient-to-br from-fire to-fire-dark">
            + Create New Campaign
          </Button>
        </Card>
      )}

      {/* Analytics Tab */}
      {tab === "Analytics" && (
        <>
          <Card className="mb-4">
            <h2 className="mb-3 text-base font-extrabold text-charcoal">
              WiFi Analytics
            </h2>
            <div className="flex justify-between">
              {WIFI_STATS.map((stat, i) => (
                <div key={i} className="text-center">
                  <p className="text-[22px] font-black text-charcoal">
                    {stat.value}
                  </p>
                  <p className="text-[11px] text-charcoal/40">{stat.label}</p>
                  <p className="mt-1 text-[11px] font-bold text-mint">
                    {stat.change}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="mb-4">
            <h2 className="mb-3 text-base font-extrabold text-charcoal">
              📡 Router Fleet
            </h2>
            <div className="flex justify-between rounded-[14px] bg-gradient-to-br from-charcoal to-night p-4 text-white">
              {ROUTER_STATS.map((stat, i) => (
                <div key={i}>
                  <p className="text-[28px] font-black">{stat.value}</p>
                  <p className="text-[11px] opacity-60">{stat.label}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="mb-3 text-base font-extrabold text-charcoal">
              Partner Plans
            </h2>
            <div className="space-y-2.5">
              {PLANS.map((plan, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between rounded-[14px] p-4 ${
                    plan.highlighted
                      ? "border-2 border-fire/25 bg-gradient-to-br from-fire/[0.04] to-gold/[0.06]"
                      : "border border-charcoal/10 bg-charcoal/5"
                  }`}
                >
                  <div>
                    <p className="text-base font-extrabold text-charcoal">
                      {plan.name}{" "}
                      {plan.highlighted && (
                        <Badge variant="warning" className="ml-1.5">
                          🔥 Popular
                        </Badge>
                      )}
                    </p>
                    <p className="mt-1 text-xs text-charcoal/40">
                      {plan.features}
                    </p>
                  </div>
                  <p className="text-xl font-black text-fire">{plan.price}</p>
                </div>
              ))}
            </div>
          </Card>
        </>
      )}
    </>
  );
}

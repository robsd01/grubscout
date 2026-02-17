"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Toggle } from "@/components/ui/toggle";

const TABS = [
  { key: "trucks", label: "My Trucks" },
  { key: "preferences", label: "Preferences" },
] as const;

type Tab = (typeof TABS)[number]["key"];

const NOTIFICATION_CHANNELS = [
  {
    icon: "🔔",
    label: "Push Notifications",
    desc: "Phone alerts",
    defaultOn: true,
  },
  {
    icon: "💬",
    label: "SMS Messages",
    desc: "Texts from trucks",
    defaultOn: true,
  },
  {
    icon: "📧",
    label: "Email Digest",
    desc: "Weekly deals roundup",
    defaultOn: false,
  },
];

export function ProfileContent() {
  const [tab, setTab] = useState<Tab>("trucks");
  const [channels, setChannels] = useState(
    NOTIFICATION_CHANNELS.map((c) => c.defaultOn),
  );

  return (
    <>
      {/* Header */}
      <div className="py-6 text-center">
        <div className="mx-auto mb-3.5 flex h-[72px] w-[72px] items-center justify-center rounded-2xl bg-gradient-to-br from-fire to-gold text-[34px] shadow-[0_6px_24px_rgba(255,90,31,0.2)]">
          👤
        </div>
        <h1 className="text-[22px] font-black text-charcoal">My GrubScout</h1>
        <div className="mt-4 flex justify-center gap-3">
          {[
            { value: 0, label: "Following", icon: "❤️" },
            { value: 0, label: "Notifs On", icon: "🔔" },
            { value: 0, label: "Active Deals", icon: "🏷️" },
          ].map((stat, i) => (
            <div
              key={i}
              className="flex-1 rounded-2xl border border-charcoal/10 bg-white px-2 py-3.5"
            >
              <div className="mb-1 text-[10px]">{stat.icon}</div>
              <div className="text-[22px] font-black text-charcoal">
                {stat.value}
              </div>
              <div className="text-[10px] font-semibold text-charcoal/40">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-4 flex border-b-2 border-charcoal/10">
        {TABS.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex-1 pb-3 text-sm font-bold transition-colors ${
              tab === key
                ? "border-b-2 border-fire text-fire"
                : "text-charcoal/40"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* My Trucks Tab */}
      {tab === "trucks" && (
        <div className="py-12 text-center">
          <div className="mb-4 text-[56px]">🔍</div>
          <p className="text-lg font-extrabold text-charcoal">
            No trucks followed yet
          </p>
          <p className="mt-2 text-sm text-charcoal/40">
            Visit a truck or tap Follow to get started.
          </p>
        </div>
      )}

      {/* Preferences Tab */}
      {tab === "preferences" && (
        <>
          <Card className="mb-4">
            <h2 className="mb-3 text-base font-extrabold text-charcoal">
              📱 Notification Channels
            </h2>
            {NOTIFICATION_CHANNELS.map((channel, i) => (
              <div
                key={i}
                className={`flex items-center justify-between py-3.5 ${
                  i > 0 ? "border-t border-charcoal/5" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-[22px]">{channel.icon}</span>
                  <div>
                    <p className="text-sm font-bold text-charcoal">
                      {channel.label}
                    </p>
                    <p className="text-xs text-charcoal/40">{channel.desc}</p>
                  </div>
                </div>
                <Toggle
                  on={channels[i]}
                  onToggle={() =>
                    setChannels((prev) =>
                      prev.map((v, j) => (j === i ? !v : v)),
                    )
                  }
                />
              </div>
            ))}
          </Card>

          <Card className="mb-4">
            <h2 className="mb-3 text-base font-extrabold text-charcoal">
              🌙 Quiet Hours
            </h2>
            <p className="mb-3.5 text-[13px] text-charcoal/40">
              No texts during these hours.
            </p>
            <div className="flex gap-3">
              {[
                { label: "From", time: "10:00 PM" },
                { label: "Until", time: "7:00 AM" },
              ].map((slot, i) => (
                <div key={i} className="flex-1">
                  <p className="mb-1.5 text-[11px] font-semibold text-charcoal/40">
                    {slot.label}
                  </p>
                  <div className="rounded-xl bg-charcoal/5 px-3.5 py-3 text-center text-base font-bold text-charcoal">
                    {slot.time}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="mb-3 text-base font-extrabold text-charcoal">
              📲 Phone Number
            </h2>
            <div className="flex items-center justify-between rounded-xl bg-charcoal/5 p-3.5">
              <span className="text-base font-bold text-charcoal">
                (602) 555-●●●●
              </span>
              <button className="rounded-lg border border-charcoal/10 bg-white px-4 py-2 text-xs font-bold">
                Change
              </button>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-charcoal/40">
              Reply STOP to any text to unsubscribe from that truck.
            </p>
          </Card>
        </>
      )}
    </>
  );
}

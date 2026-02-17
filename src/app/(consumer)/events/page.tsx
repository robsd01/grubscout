import { createClient } from "@/lib/supabase/server";
import type { Event } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatTime(start: string | null, end: string | null) {
  if (!start) return null;
  const fmt = (t: string) => {
    const [h, m] = t.split(":");
    const hour = parseInt(h, 10);
    const ampm = hour >= 12 ? "PM" : "AM";
    const h12 = hour % 12 || 12;
    return `${h12}:${m} ${ampm}`;
  };
  return end ? `${fmt(start)} – ${fmt(end)}` : fmt(start);
}

export default async function EventsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("events")
    .select("*")
    .gte("date", new Date().toISOString().split("T")[0])
    .order("date", { ascending: true });

  const events: Event[] = data ?? [];

  return (
    <div className="px-5 py-6 pb-28">
      <h1 className="text-[22px] font-black text-charcoal">
        Events &amp; Schedules
      </h1>
      <p className="mt-0.5 mb-4 text-[13px] text-charcoal/40">
        Food truck rallies, markets &amp; special events
      </p>

      {events.length === 0 ? (
        <div className="py-12 text-center">
          <div className="mb-4 text-[56px]">📅</div>
          <p className="text-lg font-extrabold text-charcoal">
            No upcoming events
          </p>
          <p className="mt-2 text-sm text-charcoal/40">
            Check back soon for food truck rallies and markets.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {events.map((event) => (
            <Card
              key={event.id}
              padding={false}
              className={
                event.featured
                  ? "border-2 border-gold/30 overflow-hidden"
                  : "overflow-hidden"
              }
            >
              {event.featured && (
                <div className="bg-gradient-to-br from-gold/15 to-fire/8 px-[18px] py-1.5 text-[11px] font-extrabold tracking-wider text-fire-dark uppercase">
                  ⭐ Featured Event
                </div>
              )}
              <div className="p-4">
                <h2 className="mb-1.5 text-[17px] font-extrabold text-charcoal">
                  {event.title}
                </h2>
                {event.description && (
                  <p className="mb-3 text-[13px] leading-relaxed text-charcoal/60">
                    {event.description}
                  </p>
                )}
                <div className="mb-3.5 flex flex-wrap gap-2">
                  <Badge>📅 {formatDate(event.date)}</Badge>
                  {event.start_time && (
                    <Badge>
                      🕐 {formatTime(event.start_time, event.end_time)}
                    </Badge>
                  )}
                  {event.location && <Badge>📍 {event.location}</Badge>}
                  <Badge>🚚 {event.truck_count} trucks</Badge>
                </div>
                <div className="flex gap-2.5">
                  <Button className="flex-1 bg-gradient-to-br from-fire to-fire-dark">
                    🔔 Remind Me
                  </Button>
                  <Button
                    variant="ghost"
                    className="border-1.5 border border-charcoal/10"
                  >
                    ↗️ Share
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

import { createClient } from "@/lib/supabase/server";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import type { Truck } from "@/lib/types";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("trucks")
    .select("*")
    .eq("status", "open");

  const openTrucks: Truck[] = data ?? [];

  return (
    <div className="px-5 py-6 pb-28">
      <h1 className="text-[22px] font-black text-charcoal">
        Business Dashboard
      </h1>
      <p className="mt-0.5 mb-4 text-[13px] text-charcoal/40">
        GrubScout Partner Portal
      </p>
      <DashboardContent openTrucks={openTrucks} />
    </div>
  );
}

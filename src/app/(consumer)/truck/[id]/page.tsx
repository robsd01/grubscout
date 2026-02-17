import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { TruckDetailContent } from "@/components/truck/truck-detail-content";
import type { Truck, MenuItem, Special, Review } from "@/lib/types";

export default async function TruckDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: truck } = await supabase
    .from("trucks")
    .select("*")
    .eq("id", id)
    .single();

  if (!truck) notFound();

  const [menuResult, specialsResult, reviewsResult] = await Promise.all([
    supabase
      .from("menu_items")
      .select("*")
      .eq("truck_id", id)
      .order("sort_order"),
    supabase
      .from("specials")
      .select("*")
      .eq("truck_id", id)
      .eq("is_active", true),
    supabase
      .from("reviews")
      .select("*")
      .eq("truck_id", id)
      .order("created_at", { ascending: false }),
  ]);

  return (
    <TruckDetailContent
      truck={truck as Truck}
      menuItems={(menuResult.data ?? []) as MenuItem[]}
      specials={(specialsResult.data ?? []) as Special[]}
      reviews={(reviewsResult.data ?? []) as Review[]}
    />
  );
}

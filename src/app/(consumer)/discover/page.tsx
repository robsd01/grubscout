import { createClient } from "@/lib/supabase/server";
import { DiscoverContent } from "@/components/discover/discover-content";
import type { Truck } from "@/lib/types";

export default async function DiscoverPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("trucks")
    .select("*")
    .order("status", { ascending: false });

  const trucks: Truck[] = data ?? [];

  return (
    <div className="mx-auto max-w-5xl px-5 py-6">
      <h1 className="text-2xl font-extrabold text-charcoal">Discover</h1>
      <p className="mt-1 mb-4 text-sm text-charcoal/50">
        Find food trucks near you
      </p>
      <DiscoverContent trucks={trucks} />
    </div>
  );
}

import { createClient } from "@/lib/supabase/server";
import { FeedContent } from "@/components/feed/feed-content";

export default async function FeedPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("feed_posts")
    .select("*, trucks!inner(name, emoji)")
    .order("created_at", { ascending: false });

  const posts = data ?? [];

  return (
    <div className="px-5 py-6">
      <h1 className="text-2xl font-extrabold text-charcoal">Live Feed</h1>
      <p className="mt-1 mb-4 text-sm text-charcoal/50">
        What&apos;s happening right now at trucks near you
      </p>
      <FeedContent posts={posts} />
    </div>
  );
}

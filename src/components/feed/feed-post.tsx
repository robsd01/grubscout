import type { FeedPost as FeedPostType } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface FeedPostProps {
  post: FeedPostType;
  truckName?: string;
  truckEmoji?: string;
}

export function FeedPost({ post, truckName, truckEmoji }: FeedPostProps) {
  return (
    <Card className="mx-5 mb-3">
      <div className="flex items-center gap-2.5">
        <span className="text-2xl">{truckEmoji}</span>
        <div className="flex-1">
          <span className="text-sm font-bold text-charcoal">{truckName}</span>
        </div>
        <Badge variant={post.type === "flash_deal" ? "fire" : "default"}>
          {post.type === "flash_deal"
            ? "Flash Deal"
            : post.type === "photo"
              ? "Photo"
              : post.type === "location"
                ? "Location"
                : "Update"}
        </Badge>
      </div>

      {post.text && (
        <p className="mt-2.5 text-sm text-charcoal/80">{post.text}</p>
      )}

      <div className="mt-3 flex items-center gap-4 text-xs text-charcoal/40">
        <span>{post.like_count} likes</span>
        <span>{post.comment_count} comments</span>
      </div>
    </Card>
  );
}

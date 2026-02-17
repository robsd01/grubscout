"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { FeedPost } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type FeedPostWithTruck = FeedPost & {
  trucks: { name: string; emoji: string | null };
};

interface FeedContentProps {
  posts: FeedPostWithTruck[];
}

function formatTimeAgo(timestamp: string): string {
  const diff = Date.now() - new Date(timestamp).getTime();
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours === 1) return "1 hr ago";
  if (hours < 24) return `${hours} hrs ago`;
  const days = Math.floor(hours / 24);
  return `${days} day${days !== 1 ? "s" : ""} ago`;
}

function getTimeRemaining(expiresAt: string | null): string | null {
  if (!expiresAt) return null;
  const diff = new Date(expiresAt).getTime() - Date.now();
  if (diff <= 0) return "Expired";
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 60) return `${minutes} min left`;
  const hours = Math.floor(minutes / 60);
  const remainingMin = minutes % 60;
  return remainingMin > 0
    ? `${hours}h ${remainingMin}m left`
    : `${hours}h left`;
}

function FeedPostCard({
  post,
  liked,
  onToggleLike,
}: {
  post: FeedPostWithTruck;
  liked: boolean;
  onToggleLike: () => void;
}) {
  const isFlash = post.type === "flash_deal";
  const timeRemaining = getTimeRemaining(post.expires_at);

  return (
    <Card
      padding={false}
      className={isFlash ? "border-2 border-fire/20" : ""}
    >
      {/* Flash deal banner */}
      {isFlash && (
        <div className="flex items-center justify-between bg-gradient-to-br from-fire to-fire-dark px-4 py-2 rounded-t-2xl">
          <span className="text-xs font-extrabold tracking-wide text-white">
            ⚡ FLASH DEAL
          </span>
          {timeRemaining && (
            <Badge
              variant={timeRemaining === "Expired" ? "default" : "warning"}
              className="text-[10px]"
            >
              {timeRemaining}
            </Badge>
          )}
        </div>
      )}

      <div className="p-4">
        {/* Truck header */}
        <Link
          href={`/truck/${post.truck_id}`}
          className="flex items-center gap-2.5"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-fire/10 to-gold/10 text-xl">
            {post.trucks.emoji ?? "🚚"}
          </div>
          <div className="flex-1">
            <div className="text-sm font-extrabold text-charcoal">
              {post.trucks.name}
            </div>
            <div className="text-xs text-charcoal/40">
              {formatTimeAgo(post.created_at)}
            </div>
          </div>
          {post.type === "location" && (
            <Badge className="bg-blue-500/10 text-blue-600">
              📍 New Spot
            </Badge>
          )}
        </Link>

        {/* Post text */}
        {post.text && (
          <p className="mt-3 text-[15px] font-medium leading-relaxed text-charcoal">
            {post.text}
          </p>
        )}

        {/* Photo placeholder */}
        {post.type === "photo" && (
          <div className="mt-3 flex h-[180px] items-center justify-center rounded-2xl border border-charcoal/10 bg-gradient-to-br from-charcoal/[0.03] to-night/[0.02] text-6xl">
            📷
          </div>
        )}

        {/* Location box */}
        {post.location && (
          <div className="mt-3 flex items-center gap-2 rounded-xl border border-blue-500/10 bg-blue-500/[0.04] px-3.5 py-2.5">
            <span className="text-base">📍</span>
            <span className="text-[13px] font-semibold text-charcoal">
              {post.location}
            </span>
            <span className="ml-auto text-xs font-bold text-blue-600 cursor-pointer">
              Directions →
            </span>
          </div>
        )}

        {/* Deal code box */}
        {post.deal_code && (
          <div className="mt-3 flex items-center justify-between rounded-xl border-[1.5px] border-dashed border-fire/30 bg-fire/[0.04] px-4 py-3">
            <div>
              <div className="text-[11px] font-semibold text-charcoal/40">
                USE CODE
              </div>
              <div className="text-lg font-black tracking-[2px] text-fire">
                {post.deal_code}
              </div>
            </div>
          </div>
        )}

        {/* Engagement bar */}
        <div className="mt-3 flex items-center gap-5 pt-1">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              onToggleLike();
            }}
            className={`flex items-center gap-1.5 text-[13px] font-semibold transition-colors ${
              liked ? "text-red-500" : "text-charcoal/40"
            }`}
          >
            {liked ? "❤️" : "🤍"}{" "}
            {post.like_count + (liked ? 1 : 0)}
          </button>
          <span className="flex items-center gap-1.5 text-[13px] font-semibold text-charcoal/40">
            💬 {post.comment_count}
          </span>
          <span className="ml-auto flex items-center gap-1.5 text-[13px] font-semibold text-charcoal/40 cursor-pointer">
            ↗️ Share
          </span>
        </div>
      </div>
    </Card>
  );
}

export function FeedContent({ posts }: FeedContentProps) {
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
  const [, setTick] = useState(0);

  // Update countdown timers every 60 seconds
  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 60_000);
    return () => clearInterval(interval);
  }, []);

  function toggleLike(id: string) {
    setLikedPosts((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-12 text-center">
        <span className="text-4xl">📱</span>
        <p className="text-sm font-semibold text-charcoal/50">No posts yet</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {posts.map((post) => (
        <FeedPostCard
          key={post.id}
          post={post}
          liked={likedPosts.has(post.id)}
          onToggleLike={() => toggleLike(post.id)}
        />
      ))}
    </div>
  );
}

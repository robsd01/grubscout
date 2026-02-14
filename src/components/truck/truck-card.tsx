import Link from "next/link";
import type { Truck } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TruckCardProps {
  truck: Truck;
}

export function TruckCard({ truck }: TruckCardProps) {
  const isOpen = truck.status === "open";

  return (
    <Link href={`/truck/${truck.id}`}>
      <Card className="mx-5 mb-3.5">
        <div className="flex items-start">
          <div
            className={`flex h-13 w-13 items-center justify-center rounded-xl text-3xl ${
              isOpen ? "bg-fire/10" : "bg-charcoal/5"
            }`}
          >
            {truck.emoji}
          </div>
          <div className="ml-3.5 flex-1">
            <span className="text-base font-extrabold text-charcoal">
              {truck.name}
            </span>
            <div className="mt-0.5 text-sm text-charcoal/50">
              {truck.cuisine}
            </div>
          </div>
          <Badge variant={isOpen ? "success" : "default"}>
            {isOpen ? "Open" : "Closed"}
          </Badge>
        </div>

        <div className="mt-2.5 flex items-center gap-3.5 text-sm text-charcoal/60">
          <span>
            <span className="font-bold text-gold">{truck.rating}</span> (
            {truck.review_count})
          </span>
          {truck.price_range && <span>{truck.price_range}</span>}
          {truck.avg_wait && isOpen && <span>~{truck.avg_wait}</span>}
        </div>

        {truck.tags.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {truck.tags.slice(0, 4).map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        )}
      </Card>
    </Link>
  );
}

"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import Map, { Marker } from "react-map-gl/mapbox";
import type { Truck } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

interface DiscoverMapProps {
  trucks: Truck[];
}

const PHOENIX_CENTER = {
  latitude: 33.45,
  longitude: -112.073,
  zoom: 14,
};

export function DiscoverMap({ trucks }: DiscoverMapProps) {
  const router = useRouter();

  const mappableTrucks = trucks.filter(
    (t) => t.latitude != null && t.longitude != null,
  );

  const handleMarkerClick = useCallback(
    (truck: Truck) => {
      router.push(`/truck/${truck.id}`);
    },
    [router],
  );

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl">
      <Map
        initialViewState={PHOENIX_CENTER}
        style={{ width: "100%", height: "100%" }}
        mapStyle="mapbox://styles/mapbox/streets-v12"
        mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
        scrollZoom={false}
      >
        {mappableTrucks.map((truck) => {
          const isOpen = truck.status === "open";
          return (
            <Marker
              key={truck.id}
              latitude={truck.latitude!}
              longitude={truck.longitude!}
              anchor="center"
              onClick={(e) => {
                e.originalEvent.stopPropagation();
                handleMarkerClick(truck);
              }}
            >
              <div
                className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-white text-lg shadow-md transition-transform hover:scale-110 ${
                  isOpen ? "bg-fire" : "bg-charcoal/30"
                }`}
              >
                {truck.emoji}
              </div>
            </Marker>
          );
        })}
      </Map>

      <div className="absolute bottom-3 left-3">
        <Badge variant="fire">
          {mappableTrucks.length} truck{mappableTrucks.length !== 1 ? "s" : ""}{" "}
          live nearby
        </Badge>
      </div>
    </div>
  );
}

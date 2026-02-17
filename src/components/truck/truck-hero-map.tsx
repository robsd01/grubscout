"use client";

import Map, { Marker } from "react-map-gl/mapbox";

interface TruckHeroMapProps {
  latitude: number;
  longitude: number;
}

export function TruckHeroMap({ latitude, longitude }: TruckHeroMapProps) {
  return (
    <Map
      initialViewState={{ latitude, longitude, zoom: 15 }}
      style={{ width: "100%", height: "100%" }}
      mapStyle="mapbox://styles/mapbox/streets-v12"
      mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
      scrollZoom={false}
      dragPan={false}
      dragRotate={false}
      doubleClickZoom={false}
      touchZoomRotate={false}
      keyboard={false}
      cursor="default"
    >
      <Marker latitude={latitude} longitude={longitude} anchor="center">
        <div className="h-3 w-3 rounded-full border-2 border-white bg-fire shadow-md" />
      </Marker>
    </Map>
  );
}

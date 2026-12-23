"use client";

import { latLng } from "leaflet";
import { MapContainer, TileLayer, Circle } from "react-leaflet";
import "leaflet/dist/leaflet.css";

// Defaults: Columbus, NC coordinates - 20 mile radius
const CENTER: [number, number] = [35.2532, -82.1445];
const RADIUS_METERS = 20 * 1609.34;

type ServiceAreaMapProps = {
  center?: [number, number];
  radiusMeters?: number;
  color?: string;
  /** Pick the zoom that fits the whole circle instead of the default zoom 9. */
  fitCircle?: boolean;
};

export default function ServiceAreaMap({
  center = CENTER,
  radiusMeters = RADIUS_METERS,
  color = "#d946ef",
  fitCircle = false,
}: ServiceAreaMapProps) {
  const view = fitCircle
    ? { bounds: latLng(center).toBounds(radiusMeters * 2), boundsOptions: { padding: [4, 4] as [number, number] } }
    : { center, zoom: 9 };

  return (
    <div className="h-[400px] w-full md:h-[450px] [&_.leaflet-container]:cursor-default [&_.leaflet-container]:pointer-events-none">
      <MapContainer
        {...view}
        className="h-full w-full"
        dragging={false}
        zoomControl={false}
        scrollWheelZoom={false}
        doubleClickZoom={false}
        touchZoom={false}
        boxZoom={false}
        keyboard={false}
        attributionControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Circle
          center={center}
          radius={radiusMeters}
          pathOptions={{
            color,
            fillColor: color,
            fillOpacity: 0.2,
            weight: 2,
          }}
        />
      </MapContainer>
    </div>
  );
}

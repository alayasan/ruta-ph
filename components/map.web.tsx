"use client";

import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef, useState } from "react";

interface MapProps {
  centerCoordinate: [number, number];
  zoomLevel: number;
}

export default function Map({ centerCoordinate, zoomLevel }: MapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient || !mapContainer.current || map.current) return;

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: "https://tiles.openfreemap.org/styles/liberty",
      center: [centerCoordinate[0], centerCoordinate[1]],
      zoom: zoomLevel,
    });

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, [isClient, centerCoordinate, zoomLevel]);

  return (
    <div
      ref={mapContainer}
      style={{
        width: "100%",
        height: "100%",
        flex: 1,
      }}
    />
  );
}

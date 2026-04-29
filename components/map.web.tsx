import { Stop } from "@/types/routes";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef, useState } from "react";

interface MapProps {
  centerCoordinate: [number, number];
  zoomLevel: number;
  onStopClick?: (stop: Stop) => void;
  routePolyline?: [number, number][];
  stops?: Stop[];
  highlightedStops?: { start?: Stop; end?: Stop };
}

export default function WebMap({
  centerCoordinate,
  zoomLevel,
  onStopClick,
  routePolyline,
  stops,
  highlightedStops,
}: MapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current) return;

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: "https://tiles.openfreemap.org/styles/liberty",
      center: [centerCoordinate[0], centerCoordinate[1]],
      zoom: zoomLevel,
    });

    map.current.on("load", () => setMapLoaded(true));

    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, []);

  // Update center and zoom
  useEffect(() => {
    if (!map.current) return;
    map.current.flyTo({
      center: [centerCoordinate[0], centerCoordinate[1]],
      zoom: zoomLevel,
      duration: 0,
    });
  }, [centerCoordinate, zoomLevel]);

  // Add route polyline
  useEffect(() => {
    if (!map.current || !mapLoaded) return;

    // Remove existing route layer and source
    if (map.current.getLayer("route-line")) {
      map.current.removeLayer("route-line");
    }
    if (map.current.getSource("route-source")) {
      map.current.removeSource("route-source");
    }

    if (routePolyline && routePolyline.length > 0) {
      map.current.addSource("route-source", {
        type: "geojson",
        data: {
          type: "Feature",
          geometry: {
            type: "LineString",
            coordinates: routePolyline,
          },
          properties: {},
        },
      });

      map.current.addLayer({
        id: "route-line",
        type: "line",
        source: "route-source",
        paint: {
          "line-color": "#4ECDC4",
          "line-width": 4,
        },
      });
    }
  }, [routePolyline, mapLoaded]);

  // Add stop markers
  useEffect(() => {
    if (!map.current || !mapLoaded) return;

    // Remove existing markers
    document.querySelectorAll(".stop-marker").forEach((el) => el.remove());

    if (stops && stops.length > 0) {
      stops.forEach((stop) => {
        const isStart = stop.id === highlightedStops?.start?.id;
        const isEnd = stop.id === highlightedStops?.end?.id;

        const el = document.createElement("div");
        el.className = "stop-marker";
        el.style.width = "24px";
        el.style.height = "24px";
        el.style.borderRadius = "50%";
        el.style.backgroundColor = isStart
          ? "#FF6B6B"
          : isEnd
            ? "#FFD93D"
            : "#4ECDC4";
        el.style.border = "2px solid white";
        el.style.cursor = "pointer";
        el.style.boxShadow = "0 2px 4px rgba(0,0,0,0.2)";

        el.addEventListener("click", () => {
          onStopClick?.(stop);
          // Show popup
          const popup = new maplibregl.Popup({ offset: 25 })
            .setLngLat([stop.lng, stop.lat])
            .setHTML(
              `<div style="padding: 8px"><strong>${stop.name}</strong>` +
                (stop.landmark
                  ? `<div style="font-size: 12px">${stop.landmark}</div>`
                  : "") +
                (stop.barangay
                  ? `<div style="font-size: 11px; color: #666">${stop.barangay}</div>`
                  : "") +
                `</div>`,
            )
            .addTo(map.current!);
        });

        new maplibregl.Marker({ element: el })
          .setLngLat([stop.lng, stop.lat])
          .addTo(map.current!);
      });
    }
  }, [stops, highlightedStops, mapLoaded, onStopClick]);

  return <div ref={mapContainer} style={{ width: "100%", height: "100%" }} />;
}

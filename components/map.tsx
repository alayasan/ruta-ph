// Type-only re-export for IDE support
// Component automatically resolves to map.web.tsx or map.native.tsx via Expo platform extensions
export type { Stop } from "@/types/routes";
export interface MapProps {
  centerCoordinate: [number, number];
  zoomLevel: number;
  onStopClick?: (stop: Record<string, any>) => void;
  routePolyline?: [number, number][];
  stops?: Record<string, any>[];
  highlightedStops?: { start?: Record<string, any>; end?: Record<string, any> };
}

import routesData from "../data/routes.json";
import { Route, SearchResult, Stop } from "../types/routes";

// Fuzzy search helper
function fuzzyMatch(query: string, text: string): number {
  const queryLower = query.toLowerCase();
  const textLower = text.toLowerCase();

  if (textLower === queryLower) return 2; // Exact match
  if (textLower.includes(queryLower)) return 1.5; // Contains match
  if (queryLower.split("").every((char) => textLower.includes(char))) return 1; // Fuzzy match
  return 0; // No match
}

export async function getRoutes(): Promise<Route[]> {
  // In production, this would call an API
  return routesData.routes as Route[];
}

export async function getRoute(id: string): Promise<Route | null> {
  const routes = await getRoutes();
  return routes.find((r) => r.id === id) || null;
}

export async function searchStops(query: string): Promise<Stop[]> {
  if (!query || query.trim().length === 0) return [];

  const routes = await getRoutes();
  const allStops: Stop[] = [];

  routes.forEach((route) => {
    route.stops.forEach((stop) => {
      allStops.push({
        ...stop,
        routeId: route.id, // Store route context
      } as any);
    });
  });

  // Score and filter stops
  const scored = allStops
    .map((stop) => {
      const nameScore = fuzzyMatch(query, stop.name);
      const landmarkScore = fuzzyMatch(query, stop.landmark || "");
      const barangayScore = fuzzyMatch(query, stop.barangay || "");
      const maxScore = Math.max(nameScore, landmarkScore, barangayScore);
      return { stop, score: maxScore };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);

  return scored.map((item) => item.stop);
}

export async function findRoutesBetweenStops(
  startStopId: string,
  endStopId: string
): Promise<SearchResult[]> {
  const routes = await getRoutes();
  const results: SearchResult[] = [];

  routes.forEach((route) => {
    const startStop = route.stops.find((s) => s.id === startStopId);
    const endStop = route.stops.find((s) => s.id === endStopId);

    if (startStop && endStop) {
      // Check if stops are in order (allows for routes that go in both directions)
      const startIdx = startStop.sequenceNumber;
      const endIdx = endStop.sequenceNumber;

      if (startIdx < endIdx) {
        const distance = calculateDistance(startStop, endStop);
        const estimatedMinutes = Math.ceil((distance / 20) * 60); // ~20 km/h average

        results.push({
          route,
          startStop,
          endStop,
          distanceKm: Math.round(distance * 10) / 10,
          estimatedMinutes,
        });
      }
    }
  });

  return results.sort((a, b) => a.estimatedMinutes - b.estimatedMinutes);
}

export function calculateDistance(
  stop1: Stop,
  stop2: Stop
): number {
  // Haversine formula (distance in km)
  const R = 6371; // Earth's radius in km
  const dLat = ((stop2.lat - stop1.lat) * Math.PI) / 180;
  const dLng = ((stop2.lng - stop1.lng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((stop1.lat * Math.PI) / 180) *
    Math.cos((stop2.lat * Math.PI) / 180) *
    Math.sin(dLng / 2) *
    Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export async function getRoutePolyline(stops: Stop[]): Promise<[number, number][]> {
  // Return coordinates as [lng, lat] for GeoJSON
  return stops.map((stop) => [stop.lng, stop.lat]);
}

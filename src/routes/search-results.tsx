import Map from "../components/map";
import { findRoutesBetweenStops } from "../lib/route-service";
import { SearchResult } from "../types/routes";
import { useNavigate, useSearch } from "@tanstack/react-router";
import React, { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";

interface SearchParams {
  startStopId: string;
  endStopId: string;
  startName: string;
  endName: string;
}

export default function SearchResults() {
  const navigate = useNavigate();
  const search = useSearch({ from: "/search-results" }) as SearchParams | undefined;
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedResult, setSelectedResult] = useState<SearchResult | null>(null);

  useEffect(() => {
    const loadResults = async () => {
      if (search?.startStopId && search?.endStopId) {
        const searchResults = await findRoutesBetweenStops(
          search.startStopId,
          search.endStopId,
        );
        setResults(searchResults);
      }
      setLoading(false);
    };

    loadResults();
  }, [search?.startStopId, search?.endStopId]);

  const handleSelectRoute = (result: SearchResult) => {
    setSelectedResult(result);
  };

  const handleViewDetail = () => {
    if (selectedResult) {
      navigate({
        to: `/route-detail/${selectedResult.route.id}`,
      });
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-cyan-500 border-t-transparent"></div>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="flex h-screen w-full flex-col bg-gray-50 dark:bg-gray-900">
        <div className="border-b border-gray-200 bg-white px-4 py-4 dark:border-gray-700 dark:bg-gray-800">
          <button
            onClick={() => navigate({ to: "/" })}
            className="flex items-center gap-2 text-sm font-semibold text-cyan-500 hover:text-cyan-600"
          >
            <ArrowLeft size={18} /> Back
          </button>
        </div>
        <div className="flex flex-1 flex-col items-center justify-center px-6">
          <h2 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
            No Routes Found
          </h2>
          <p className="mb-6 text-center text-sm text-gray-600 dark:text-gray-400">
            Sorry, we couldn't find a route from {search?.startName} to{" "}
            {search?.endName}. Try different stops.
          </p>
          <button
            onClick={() => navigate({ to: "/" })}
            className="rounded-lg bg-cyan-500 px-6 py-2 font-semibold text-white hover:bg-cyan-600"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full flex-col bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white px-4 py-4 dark:border-gray-700 dark:bg-gray-800">
        <button
          onClick={() => navigate({ to: "/" })}
          className="mb-2 flex items-center gap-2 text-sm font-semibold text-cyan-500 hover:text-cyan-600"
        >
          <ArrowLeft size={18} /> Back
        </button>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
          Available Routes
        </h1>
      </div>

      {/* Map Preview (if a route is selected) */}
      {selectedResult && (
        <div className="h-60 w-full border-b border-gray-200 dark:border-gray-700">
          <Map
            centerCoordinate={[124.64, 8.48]}
            zoomLevel={12}
            routePolyline={selectedResult.route.stops.map((s) => [
              s.lng,
              s.lat,
            ])}
            stops={selectedResult.route.stops}
            highlightedStops={{
              start: selectedResult.startStop,
              end: selectedResult.endStop,
            }}
          />
        </div>
      )}

      {/* Routes List */}
      <div className="flex-1 overflow-auto px-3 py-3">
        {results.map((item) => (
          <button
            key={item.route.id}
            onClick={() => handleSelectRoute(item)}
            className={`mb-3 w-full rounded-lg border-2 p-4 text-left transition-colors ${
              selectedResult?.route.id === item.route.id
                ? "border-cyan-500 bg-cyan-50 dark:bg-cyan-900/20"
                : "border-gray-200 bg-white hover:border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-gray-600"
            }`}
          >
            <div className="mb-3 flex items-center gap-3">
              <div
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: item.route.color }}
              />
              <h3 className="font-bold text-gray-900 dark:text-white">
                Route {item.route.routeNumber}: {item.route.name}
              </h3>
            </div>

            <div className="mb-3 space-y-1 text-sm text-gray-700 dark:text-gray-300">
              <p>✓ Distance: {item.distanceKm} km</p>
              <p>⏱ Est. Time: {item.estimatedMinutes} min</p>
              <p>🛑 Stops: {item.route.stops.length}</p>
            </div>

            <div className="rounded-lg border-l-4 border-cyan-500 bg-gray-50 p-3 dark:bg-gray-700">
              <p className="mb-1 text-xs font-semibold text-gray-600 dark:text-gray-400">
                Via:
              </p>
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                {item.startStop.name} → {item.endStop.name}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Action Button */}
      {selectedResult && (
        <div className="border-t border-gray-200 bg-white px-4 py-4 dark:border-gray-700 dark:bg-gray-800">
          <button
            onClick={handleViewDetail}
            className="w-full rounded-lg bg-cyan-500 py-3 font-bold text-white hover:bg-cyan-600"
          >
            View Route Details
          </button>
        </div>
      )}
    </div>
  );
}

import { searchStops } from "../lib/route-service";
import { Stop } from "../types/routes";
import React, { useEffect, useRef, useState } from "react";
import { MapPin, Locate, Map } from "lucide-react";

interface LocationSearchProps {
  onSearch: (startStop: Stop, endStop: Stop) => void;
  onMapClick?: () => void;
}

export default function LocationSearch({
  onSearch,
  onMapClick,
}: LocationSearchProps) {
  const [startQuery, setStartQuery] = useState("");
  const [endQuery, setEndQuery] = useState("");
  const [startStops, setStartStops] = useState<Stop[]>([]);
  const [endStops, setEndStops] = useState<Stop[]>([]);
  const [selectedStart, setSelectedStart] = useState<Stop | null>(null);
  const [selectedEnd, setSelectedEnd] = useState<Stop | null>(null);
  const [loading, setLoading] = useState(false);
  const [showStartDropdown, setShowStartDropdown] = useState(false);
  const [showEndDropdown, setShowEndDropdown] = useState(false);
  const startDropdownRef = useRef<HTMLDivElement>(null);
  const endDropdownRef = useRef<HTMLDivElement>(null);

  // Search stops as user types
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (startQuery.length > 1) {
        setLoading(true);
        const results = await searchStops(startQuery);
        setStartStops(results);
        setLoading(false);
      } else {
        setStartStops([]);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [startQuery]);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (endQuery.length > 1) {
        setLoading(true);
        const results = await searchStops(endQuery);
        setEndStops(results);
        setLoading(false);
      } else {
        setEndStops([]);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [endQuery]);

  const handleSelectStart = (stop: Stop) => {
    setSelectedStart(stop);
    setStartQuery(stop.name);
    setShowStartDropdown(false);
  };

  const handleSelectEnd = (stop: Stop) => {
    setSelectedEnd(stop);
    setEndQuery(stop.name);
    setShowEndDropdown(false);
  };

  const handleSearch = () => {
    if (selectedStart && selectedEnd) {
      onSearch(selectedStart, selectedEnd);
    }
  };

  const handleRequestGPS = async () => {
    try {
      const position = await new Promise<GeolocationPosition>(
        (resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject);
        },
      );

      const { latitude, longitude } = position.coords;

      // Search for stops near current location
      const nearbyStops = await searchStops("");
      if (nearbyStops.length === 0) {
        alert("No stops found nearby. Please try a manual search.");
        return;
      }

      // Find nearest stop using haversine distance
      let nearest = nearbyStops[0];
      let minDist = Infinity;

      const R = 6371;
      for (const stop of nearbyStops) {
        const dLat = ((stop.lat - latitude) * Math.PI) / 180;
        const dLng = ((stop.lng - longitude) * Math.PI) / 180;
        const a =
          Math.sin(dLat / 2) * Math.sin(dLat / 2) +
          Math.cos((latitude * Math.PI) / 180) *
            Math.cos((stop.lat * Math.PI) / 180) *
            Math.sin(dLng / 2) *
            Math.sin(dLng / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const dist = R * c;

        if (dist < minDist) {
          minDist = dist;
          nearest = stop;
        }
      }

      setSelectedStart(nearest);
      setStartQuery(nearest.name);
      setShowStartDropdown(false);
    } catch (error) {
      console.error("GPS error:", error);
      alert("Could not get location. Please try manual search.");
    }
  };

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        startDropdownRef.current &&
        !startDropdownRef.current.contains(e.target as Node)
      ) {
        setShowStartDropdown(false);
      }
      if (
        endDropdownRef.current &&
        !endDropdownRef.current.contains(e.target as Node)
      ) {
        setShowEndDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="rounded-xl bg-white p-4 shadow-lg dark:bg-gray-900 sm:p-6">
      <h2 className="mb-4 text-lg font-bold text-gray-900 dark:text-white sm:mb-6 sm:text-xl">
        Find Your Route
      </h2>

      {/* Start Location */}
      <div className="mb-4">
        <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
          From:
        </label>
        <div className="relative mb-2 flex gap-2">
          <input
            type="text"
            className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white"
            placeholder="Search starting stop..."
            value={startQuery}
            onChange={(e) => setStartQuery(e.target.value)}
            onFocus={() => setShowStartDropdown(true)}
          />
          <button
            onClick={handleRequestGPS}
            className="flex items-center justify-center rounded-lg bg-cyan-500 p-2 text-white hover:bg-cyan-600"
            title="Use current location"
          >
            <Locate size={20} />
          </button>
        </div>

        {showStartDropdown && startStops.length > 0 && (
          <div
            ref={startDropdownRef}
            className="absolute z-10 mt-1 max-h-40 w-full overflow-auto rounded-lg border border-gray-300 bg-gray-50 dark:border-gray-600 dark:bg-gray-800"
          >
            {startStops.map((stop) => (
              <button
                key={stop.id}
                onClick={() => handleSelectStart(stop)}
                className="w-full border-b border-gray-200 px-3 py-2 text-left text-sm last:border-b-0 hover:bg-gray-200 dark:border-gray-700 dark:hover:bg-gray-700"
              >
                <div className="font-semibold text-gray-900 dark:text-white">
                  {stop.name}
                </div>
                {stop.landmark && (
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    {stop.landmark}
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* End Location */}
      <div className="mb-4">
        <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
          To:
        </label>
        <div className="relative mb-2 flex gap-2">
          <input
            type="text"
            className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white"
            placeholder="Search destination stop..."
            value={endQuery}
            onChange={(e) => setEndQuery(e.target.value)}
            onFocus={() => setShowEndDropdown(true)}
          />
          <button
            onClick={onMapClick}
            className="flex items-center justify-center rounded-lg bg-amber-500 p-2 text-white hover:bg-amber-600"
            title="Click on map"
          >
            <Map size={20} />
          </button>
        </div>

        {showEndDropdown && endStops.length > 0 && (
          <div
            ref={endDropdownRef}
            className="absolute z-10 max-h-40 w-full overflow-auto rounded-lg border border-gray-300 bg-gray-50 dark:border-gray-600 dark:bg-gray-800"
          >
            {endStops.map((stop) => (
              <button
                key={stop.id}
                onClick={() => handleSelectEnd(stop)}
                className="w-full border-b border-gray-200 px-3 py-2 text-left text-sm last:border-b-0 hover:bg-gray-200 dark:border-gray-700 dark:hover:bg-gray-700"
              >
                <div className="font-semibold text-gray-900 dark:text-white">
                  {stop.name}
                </div>
                {stop.landmark && (
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    {stop.landmark}
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Search Button */}
      <button
        onClick={handleSearch}
        disabled={!selectedStart || !selectedEnd}
        className={`w-full rounded-lg py-2.5 font-bold text-white transition-colors ${
          selectedStart && selectedEnd
            ? "bg-cyan-500 hover:bg-cyan-600"
            : "cursor-not-allowed bg-gray-300 dark:bg-gray-700"
        }`}
      >
        Search Routes
      </button>

      {loading && (
        <div className="mt-3 flex items-center justify-center">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-cyan-500 border-t-transparent"></div>
        </div>
      )}
    </div>
  );
}

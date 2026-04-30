import LocationSearch from "../components/location-search";
import Map from "../components/map";
import { Stop } from "../types/routes";
import { useNavigate } from "@tanstack/react-router";
import React, { useState } from "react";

export default function Home() {
  const navigate = useNavigate();
  const [mapClickMode, setMapClickMode] = useState(false);

  const handleSearch = (startStop: Stop, endStop: Stop) => {
    // Navigate to search results with query params
    navigate({
      to: "/search-results",
      search: {
        startStopId: startStop.id,
        endStopId: endStop.id,
        startName: startStop.name,
        endName: endStop.name,
      },
    });
  };

  return (
    <div className="relative h-screen w-full">
      <div className="h-full w-full">
        <Map centerCoordinate={[124.64, 8.48]} zoomLevel={12} />
      </div>
      <div className="absolute bottom-0 left-0 right-0 z-10 p-4">
        <LocationSearch
          onSearch={handleSearch}
          onMapClick={() => setMapClickMode(!mapClickMode)}
        />
      </div>
    </div>
  );
}

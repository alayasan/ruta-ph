import Map from "../../components/map";
import { getRoute } from "../../lib/route-service";
import { Route } from "../../types/routes";
import { useNavigate, useParams } from "@tanstack/react-router";
import React, { useEffect, useState } from "react";
import { ArrowLeft, AlertCircle, Edit } from "lucide-react";

export default function RouteDetail() {
  const navigate = useNavigate();
  const { id } = useParams({ from: "/route-detail/$id" });
  const [route, setRoute] = useState<Route | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRoute = async () => {
      if (id) {
        const data = await getRoute(id);
        setRoute(data);
      }
      setLoading(false);
    };

    loadRoute();
  }, [id]);

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-cyan-500 border-t-transparent"></div>
      </div>
    );
  }

  if (!route) {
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
        <div className="flex flex-1 items-center justify-center">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Route Not Found
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full flex-col bg-gray-50 dark:bg-gray-900">
      {/* Map */}
      <div className="h-72 w-full">
        <Map
          centerCoordinate={[124.64, 8.48]}
          zoomLevel={12}
          routePolyline={route.stops.map((s) => [s.lng, s.lat])}
          stops={route.stops}
        />
      </div>

      {/* Header */}
      <div className="border-b border-gray-200 bg-white px-4 py-3 dark:border-gray-700 dark:bg-gray-800">
        <button
          onClick={() => navigate({ to: "/" })}
          className="flex items-center gap-2 text-sm font-semibold text-cyan-500 hover:text-cyan-600"
        >
          <ArrowLeft size={18} /> Back
        </button>
      </div>

      {/* Route Info */}
      <div className="mx-3 mt-3 mb-3 rounded-xl bg-white p-4 shadow-sm dark:bg-gray-800">
        <div className="mb-3 flex items-center gap-3">
          <div
            className="h-4 w-4 rounded-full"
            style={{ backgroundColor: route.color }}
          />
          <div>
            <p className="text-xs font-semibold text-gray-600 dark:text-gray-400">
              Route {route.routeNumber}
            </p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              {route.name}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-xs text-gray-600 dark:text-gray-400">Roundtrip</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              {route.roundtripDistance} km
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-600 dark:text-gray-400">Stops</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              {route.stops.length}
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-600 dark:text-gray-400">Status</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              {route.verified ? "✓ Verified" : "Unverified"}
            </p>
          </div>
        </div>
      </div>

      {/* Stops List */}
      <div className="overflow-auto flex-1 px-3">
        <h3 className="mb-2 text-sm font-bold text-gray-900 dark:text-white">
          Route Stops ({route.stops.length})
        </h3>
        <div className="space-y-2 pb-4">
          {route.stops.map((stop, index) => (
            <div key={stop.id} className="flex gap-3 rounded-lg bg-white p-3 dark:bg-gray-800">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-cyan-500 text-xs font-bold text-white">
                {index + 1}
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="font-semibold text-gray-900 dark:text-white">
                  {stop.name}
                </p>
                {stop.landmark && (
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {stop.landmark}
                  </p>
                )}
                {stop.barangay && (
                  <p className="text-xs text-gray-500 dark:text-gray-500">
                    Brgy. {stop.barangay}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="border-t border-gray-200 bg-white px-3 py-3 dark:border-gray-700 dark:bg-gray-800">
        <div className="flex gap-3">
          <button className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-500 py-2.5 font-bold text-white hover:bg-red-600">
            <AlertCircle size={18} />
            Report Issue
          </button>
          <button className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-amber-500 py-2.5 font-bold text-white hover:bg-amber-600">
            <Edit size={18} />
            Suggest Edit
          </button>
        </div>
      </div>
    </div>
  );
}

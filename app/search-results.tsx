import Map from "@/components/map";
import { findRoutesBetweenStops } from "@/lib/route-service";
import { SearchResult } from "@/types/routes";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function SearchResults() {
  const router = useRouter();
  const { startStopId, endStopId, startName, endName } = useLocalSearchParams();
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedResult, setSelectedResult] = useState<SearchResult | null>(
    null,
  );

  useEffect(() => {
    const loadResults = async () => {
      if (startStopId && endStopId) {
        const searchResults = await findRoutesBetweenStops(
          startStopId as string,
          endStopId as string,
        );
        setResults(searchResults);
      }
      setLoading(false);
    };

    loadResults();
  }, [startStopId, endStopId]);

  const handleSelectRoute = (result: SearchResult) => {
    setSelectedResult(result);
  };

  const handleViewDetail = () => {
    if (selectedResult) {
      router.push({
        pathname: "/route-detail/[id]",
        params: { id: selectedResult.route.id },
      });
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#4ECDC4" />
      </View>
    );
  }

  if (results.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>No Routes Found</Text>
          <Text style={styles.emptyMessage}>
            Sorry, we couldn't find a route from {startName} to {endName}. Try
            different stops.
          </Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => router.back()}
          >
            <Text style={styles.retryButtonText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Available Routes</Text>
      </View>

      {/* Map Preview (if a route is selected) */}
      {selectedResult && (
        <View style={styles.mapPreview}>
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
        </View>
      )}

      {/* Routes List */}
      <FlatList
        data={results}
        keyExtractor={(item) => item.route.id}
        style={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.resultCard,
              selectedResult?.route.id === item.route.id &&
                styles.resultCardSelected,
            ]}
            onPress={() => handleSelectRoute(item)}
          >
            <View style={styles.routeHeader}>
              <View
                style={[
                  styles.routeColorBadge,
                  { backgroundColor: item.route.color },
                ]}
              />
              <Text style={styles.routeName}>
                Route {item.route.routeNumber}: {item.route.name}
              </Text>
            </View>

            <View style={styles.routeInfo}>
              <Text style={styles.infoLabel}>
                ✓ Distance: {item.distanceKm} km
              </Text>
              <Text style={styles.infoLabel}>
                ⏱ Est. Time: {item.estimatedMinutes} min
              </Text>
              <Text style={styles.infoLabel}>
                🛑 Stops: {item.route.stops.length}
              </Text>
            </View>

            <View style={styles.stopsPreview}>
              <Text style={styles.stopsLabel}>Via:</Text>
              <Text style={styles.stopsList}>
                {item.startStop.name} → {item.endStop.name}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Action Button */}
      {selectedResult && (
        <TouchableOpacity
          style={styles.detailButton}
          onPress={handleViewDetail}
          activeOpacity={0.8}
        >
          <Text style={styles.detailButtonText}>View Route Details</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    paddingTop: 16,
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  backButton: {
    fontSize: 14,
    color: "#4ECDC4",
    fontWeight: "600",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 8,
    color: "#1a1a1a",
  },
  mapPreview: {
    height: 250,
    width: "100%",
    borderRadius: 0,
    overflow: "hidden",
    marginBottom: 12,
  },
  list: {
    paddingHorizontal: 12,
  },
  resultCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginVertical: 8,
    padding: 16,
    borderWidth: 2,
    borderColor: "#eee",
  },
  resultCardSelected: {
    borderColor: "#4ECDC4",
    backgroundColor: "#f0fffe",
  },
  routeHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  routeColorBadge: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
  },
  routeName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1a1a1a",
    flex: 1,
  },
  routeInfo: {
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 13,
    color: "#555",
    marginVertical: 2,
  },
  stopsPreview: {
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    padding: 10,
    borderLeftWidth: 3,
    borderLeftColor: "#4ECDC4",
  },
  stopsLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#666",
    marginBottom: 4,
  },
  stopsList: {
    fontSize: 12,
    color: "#333",
    fontWeight: "500",
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 8,
  },
  emptyMessage: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 20,
  },
  retryButton: {
    backgroundColor: "#4ECDC4",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },
  detailButton: {
    backgroundColor: "#4ECDC4",
    marginHorizontal: 12,
    marginBottom: 16,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  detailButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});

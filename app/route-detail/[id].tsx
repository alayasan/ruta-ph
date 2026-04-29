import Map from "@/components/map";
import { getRoute } from "@/lib/route-service";
import { Route } from "@/types/routes";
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

export default function RouteDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [route, setRoute] = useState<Route | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRoute = async () => {
      if (id) {
        const data = await getRoute(id as string);
        setRoute(data);
      }
      setLoading(false);
    };

    loadRoute();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#4ECDC4" />
      </View>
    );
  }

  if (!route) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Route Not Found</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Map */}
      <View style={styles.mapContainer}>
        <Map
          centerCoordinate={[124.64, 8.48]}
          zoomLevel={12}
          routePolyline={route.stops.map((s) => [s.lng, s.lat])}
          stops={route.stops}
        />
      </View>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
      </View>

      {/* Route Info */}
      <View style={styles.infoCard}>
        <View style={styles.routeHeaderInfo}>
          <View style={[styles.colorBadge, { backgroundColor: route.color }]} />
          <View>
            <Text style={styles.routeNumber}>Route {route.routeNumber}</Text>
            <Text style={styles.routeName}>{route.name}</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Roundtrip</Text>
            <Text style={styles.statValue}>{route.roundtripDistance} km</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Stops</Text>
            <Text style={styles.statValue}>{route.stops.length}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Status</Text>
            <Text style={styles.statValue}>
              {route.verified ? "✓ Verified" : "Unverified"}
            </Text>
          </View>
        </View>
      </View>

      {/* Stops List */}
      <Text style={styles.stopsTitle}>Route Stops ({route.stops.length})</Text>
      <FlatList
        data={route.stops}
        keyExtractor={(item) => item.id}
        style={styles.stopsList}
        renderItem={({ item, index }) => (
          <View style={styles.stopItem}>
            <View style={styles.stopNumber}>
              <Text style={styles.stopNumberText}>{index + 1}</Text>
            </View>
            <View style={styles.stopContent}>
              <Text style={styles.stopName}>{item.name}</Text>
              {item.landmark && (
                <Text style={styles.stopLandmark}>{item.landmark}</Text>
              )}
              {item.barangay && (
                <Text style={styles.stopBarangay}>Brgy. {item.barangay}</Text>
              )}
            </View>
          </View>
        )}
      />

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.reportButton} activeOpacity={0.8}>
          <Text style={styles.buttonText}>🚨 Report Issue</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.editButton} activeOpacity={0.8}>
          <Text style={styles.buttonText}>✏️ Suggest Edit</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  mapContainer: {
    height: 280,
    width: "100%",
    position: "relative",
    zIndex: 0,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  backButton: {
    fontSize: 14,
    color: "#4ECDC4",
    fontWeight: "600",
  },
  infoCard: {
    backgroundColor: "#fff",
    marginHorizontal: 12,
    marginTop: 12,
    marginBottom: 12,
    padding: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  routeHeaderInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  colorBadge: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 12,
  },
  routeNumber: {
    fontSize: 12,
    fontWeight: "600",
    color: "#666",
  },
  routeName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a1a",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
  },
  statLabel: {
    fontSize: 12,
    color: "#999",
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1a1a1a",
  },
  stopsTitle: {
    fontSize: 14,
    fontWeight: "700",
    marginHorizontal: 16,
    marginVertical: 8,
    color: "#1a1a1a",
  },
  stopsList: {
    flex: 1,
    paddingHorizontal: 12,
  },
  stopItem: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 8,
    marginVertical: 4,
    padding: 12,
    alignItems: "flex-start",
  },
  stopNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#4ECDC4",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  stopNumberText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
  },
  stopContent: {
    flex: 1,
  },
  stopName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 2,
  },
  stopLandmark: {
    fontSize: 12,
    color: "#666",
    marginBottom: 2,
  },
  stopBarangay: {
    fontSize: 11,
    color: "#999",
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a1a",
  },
  actionButtons: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 12,
    paddingVertical: 16,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  reportButton: {
    flex: 1,
    backgroundColor: "#FF6B6B",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  editButton: {
    flex: 1,
    backgroundColor: "#FFB347",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },
});

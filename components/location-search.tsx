import { searchStops } from "@/lib/route-service";
import { Stop } from "@/types/routes";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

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
      // Request location permission and get current position
      const position = await new Promise<GeolocationPosition>(
        (resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject);
        },
      );

      const { latitude, longitude } = position.coords;

      // Find nearest stop (simplified: just use first closest)
      const allStops = await searchStops("");
      if (allStops.length === 0) return;

      let nearest = allStops[0];
      let minDist = Infinity;

      for (const stop of allStops) {
        const dist = Math.hypot(stop.lat - latitude, stop.lng - longitude);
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

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Find Your Route</Text>

      {/* Start Location */}
      <View style={styles.section}>
        <Text style={styles.label}>From:</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Search starting stop..."
            value={startQuery}
            onChangeText={setStartQuery}
            onFocus={() => setShowStartDropdown(true)}
            placeholderTextColor="#999"
          />
          <TouchableOpacity
            style={styles.gpsButton}
            onPress={handleRequestGPS}
            activeOpacity={0.7}
          >
            <Text style={styles.gpsButtonText}>📍</Text>
          </TouchableOpacity>
        </View>

        {showStartDropdown && startStops.length > 0 && (
          <FlatList
            data={startStops}
            keyExtractor={(item) => item.id}
            style={styles.dropdown}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.dropdownItem}
                onPress={() => handleSelectStart(item)}
              >
                <Text style={styles.stopName}>{item.name}</Text>
                {item.landmark && (
                  <Text style={styles.landmark}>{item.landmark}</Text>
                )}
              </TouchableOpacity>
            )}
          />
        )}
      </View>

      {/* End Location */}
      <View style={styles.section}>
        <Text style={styles.label}>To:</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Search destination stop..."
            value={endQuery}
            onChangeText={setEndQuery}
            onFocus={() => setShowEndDropdown(true)}
            placeholderTextColor="#999"
          />
          <TouchableOpacity
            style={styles.mapButton}
            onPress={onMapClick}
            activeOpacity={0.7}
          >
            <Text style={styles.mapButtonText}>🗺️</Text>
          </TouchableOpacity>
        </View>

        {showEndDropdown && endStops.length > 0 && (
          <FlatList
            data={endStops}
            keyExtractor={(item) => item.id}
            style={styles.dropdown}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.dropdownItem}
                onPress={() => handleSelectEnd(item)}
              >
                <Text style={styles.stopName}>{item.name}</Text>
                {item.landmark && (
                  <Text style={styles.landmark}>{item.landmark}</Text>
                )}
              </TouchableOpacity>
            )}
          />
        )}
      </View>

      {/* Search Button */}
      <TouchableOpacity
        style={[
          styles.searchButton,
          !(selectedStart && selectedEnd) && styles.searchButtonDisabled,
        ]}
        onPress={handleSearch}
        disabled={!selectedStart || !selectedEnd}
        activeOpacity={0.8}
      >
        <Text style={styles.searchButtonText}>Search Routes</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="small" color="#4ECDC4" />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginHorizontal: 12,
    marginTop: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
    color: "#1a1a1a",
  },
  section: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
    color: "#333",
  },
  inputRow: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: "#1a1a1a",
  },
  gpsButton: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: "#4ECDC4",
    justifyContent: "center",
    alignItems: "center",
  },
  gpsButtonText: {
    fontSize: 20,
  },
  mapButton: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: "#FFB347",
    justifyContent: "center",
    alignItems: "center",
  },
  mapButtonText: {
    fontSize: 20,
  },
  dropdown: {
    marginTop: 4,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    backgroundColor: "#f9f9f9",
    maxHeight: 150,
  },
  dropdownItem: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  stopName: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1a1a1a",
  },
  landmark: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },
  searchButton: {
    backgroundColor: "#4ECDC4",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  searchButtonDisabled: {
    backgroundColor: "#ccc",
  },
  searchButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});

import LocationSearch from "@/components/location-search";
import Map from "@/components/map";
import { Stop } from "@/types/routes";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";

export default function App() {
  const router = useRouter();
  const [mapClickMode, setMapClickMode] = useState(false);

  const handleSearch = (startStop: Stop, endStop: Stop) => {
    // Navigate to search results
    router.push({
      pathname: "/search-results",
      params: {
        startStopId: startStop.id,
        endStopId: endStop.id,
        startName: startStop.name,
        endName: endStop.name,
      },
    });
  };

  return (
    <View style={styles.container}>
      <Map centerCoordinate={[124.64, 8.48]} zoomLevel={12} />
      <View style={styles.searchOverlay}>
        <LocationSearch
          onSearch={handleSearch}
          onMapClick={() => setMapClickMode(!mapClickMode)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
  },
  searchOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
});

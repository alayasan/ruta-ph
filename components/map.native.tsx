import { Stop } from "@/types/routes";
import { StyleSheet, Text, View } from "react-native";

interface MapProps {
  centerCoordinate: [number, number];
  zoomLevel: number;
  onStopClick?: (stop: Stop) => void;
  routePolyline?: [number, number][];
  stops?: Stop[];
  highlightedStops?: { start?: Stop; end?: Stop };
}

export default function NativeMap({
  centerCoordinate,
  zoomLevel,
  onStopClick,
  routePolyline,
  stops,
  highlightedStops,
}: MapProps) {
  return (
    <View style={styles.container}>
      <View style={styles.placeholder}>
        <Text style={styles.placeholderText}>📍 Map (Web Only)</Text>
        <Text style={styles.placeholderSubtext}>
          Build with `expo prebuild` for native maps
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  placeholder: {
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  placeholderSubtext: {
    fontSize: 14,
    color: "#999",
    marginTop: 8,
  },
});

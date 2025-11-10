import MapLibreGL from "@/lib/maplibre-init";
import { StyleSheet, View } from "react-native";

interface MapProps {
  centerCoordinate: [number, number];
  zoomLevel: number;
}

export default function Map({ centerCoordinate, zoomLevel }: MapProps) {
  return (
    <View style={styles.container}>
      <MapLibreGL.MapView
        style={styles.map}
        mapStyle="https://tiles.openfreemap.org/styles/liberty"
      >
        <MapLibreGL.Camera
          zoomLevel={zoomLevel}
          centerCoordinate={centerCoordinate}
          animationMode="flyTo"
          animationDuration={0}
        />
      </MapLibreGL.MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
});

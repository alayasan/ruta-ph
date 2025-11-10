import Map from "@/components/map";
import { StyleSheet, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Map centerCoordinate={[121.0244, 14.5547]} zoomLevel={11} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

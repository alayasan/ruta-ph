# MapLibre Integration

This project uses MapLibre GL for cross-platform mapping support:

## Platform-Specific Implementation

### Native (iOS/Android)
- Uses `@maplibre/maplibre-react-native`
- Implementation: `components/map.tsx`
- Fully native performance with MapLibre Native SDK

### Web
- Uses `maplibre-gl` (MapLibre GL JS)
- Implementation: `components/map.web.tsx`
- Renders using WebGL in the browser

## How It Works

React Native's platform-specific file extensions (`.web.tsx` vs `.tsx`) automatically handle the selection:

- **On Web**: Imports `map.web.tsx`
- **On Native** (iOS/Android): Imports `map.tsx`

## Usage

```tsx
import Map from "@/components/map";

<Map 
  centerCoordinate={[121.0244, 14.5547]} // [longitude, latitude]
  zoomLevel={11} 
/>
```

## Map Style

Both implementations use OpenFreeMap's "liberty" style:
- URL: `https://tiles.openfreemap.org/styles/liberty`
- No API key required
- Open-source map tiles

## Coordinates

Current default coordinates are set to Manila, Philippines:
- Longitude: 121.0244
- Latitude: 14.5547
- Zoom: 11

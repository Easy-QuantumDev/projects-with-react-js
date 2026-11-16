import { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import { useEffect } from "react";
import { useMap } from "react-leaflet";
import { maplibreGL } from "@maplibre/maplibre-gl-leaflet";
import { setWorkerUrl } from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";

import "maplibre-gl/dist/maplibre-gl.css";
setWorkerUrl(workerUrl);
function DarkMapLayer() {
  const map = useMap();

  useEffect(() => {
    const layer = maplibreGL({
      style: "https://tiles.openfreemap.org/styles/dark",
    });

    layer.addTo(map);

    return () => {
      map.removeLayer(layer);
    };
  }, [map]);

  return null;
}
function MapClickHandler({ onLocationSelect }) {
  useMapEvents({
    click(event) {
      const { lat, lng } = event.latlng;

      onLocationSelect({
        latitude: lat,
        longitude: lng,
      });
    },
  });

  return null;
}

function WeatherMap({ onLocationSelect }) {
  const [position, setPosition] = useState([51.505, -0.09]);

  function handleMapClick(location) {
    setPosition([location.latitude, location.longitude]);

    onLocationSelect(location);
  }

  return (
    <section className="weather-map-section">
      <div className="map-header">
        <h2>Explore Weather Map</h2>
        <p>Click anywhere on the map to explore the weather.</p>
      </div>

      <MapContainer
        center={position}
        zoom={5}
        scrollWheelZoom={true}
        className="weather-map"
      >
    <DarkMapLayer />

        <MapClickHandler onLocationSelect={handleMapClick} />

        <Marker position={position} />
      </MapContainer>
    </section>
  );
}

export default WeatherMap;

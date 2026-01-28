import { useEffect, useState } from "react";
import styles from "./Map.module.css";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
  useMapEvent,
} from "react-leaflet";
import { Cities } from "../contexts/CitiesContext";
import { useGeolocation } from "../hooks/useGeolocation";
import Button from "./Button";

export default function Map() {
  const [searchParams] = useSearchParams();
  const mapLat = searchParams.get("lat");
  const mapLng = searchParams.get("lng");

  const {
    isLoading: isLoadingPosition,
    position: geolocationPosition,
    getPosition,
  } = useGeolocation();

  const [position, setPosition] = useState([40, 0]);
  const { cities } = Cities();

  // From URL
  useEffect(() => {
    if (mapLat && mapLng && !isNaN(Number(mapLat)) && !isNaN(Number(mapLng))) {
      setPosition([Number(mapLat), Number(mapLng)]);
    }
  }, [mapLat, mapLng]);

  // From Geolocation
  useEffect(() => {
    if (geolocationPosition) {
      setPosition([geolocationPosition.lat, geolocationPosition.lng]);
    }
  }, [geolocationPosition]);

  return (
    <div className={styles.mapContainer}>
      <Button
        type="position"
        onClick={getPosition}
        disabled={isLoadingPosition}>
        {isLoadingPosition ? "Loading..." : "Use Your Position"}
      </Button>

      <MapContainer
        className={styles.mapContainer}
        center={position}
        zoom={6}
        scrollWheelZoom={false}>
        <TileLayer
          attribution="&copy; OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {cities.map((city) => (
          <Marker
            key={city.id}
            position={[city.position.lat, city.position.lng]}>
            <Popup>
              {city.emoji} <br /> {city.cityName}
            </Popup>
          </Marker>
        ))}

        <ChangeCenter position={position} />
        <DetectLink />
      </MapContainer>
    </div>
  );
}

function ChangeCenter({ position }) {
  const map = useMap();

  useEffect(() => {
    if (!position || isNaN(position[0]) || isNaN(position[1])) return;

    map.setView(position);
  }, [map, position]);

  return null;
}

function DetectLink() {
  const navigate = useNavigate();

  useMapEvent({
    click: (e) => {
      navigate(`form?lat=${e.latlng.lat}&lng=${e.latlng.lng}`);
    },
  });
}

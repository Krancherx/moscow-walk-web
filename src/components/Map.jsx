import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import { useState, useEffect } from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom icon for location markers (blue circles with numbers)
const createLocationIcon = (number) => {
  return L.divIcon({
    className: 'custom-location-icon',
    html: `<div style="
      background-color: #2196F3;
      color: white;
      border-radius: 50%;
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 16px;
      border: 3px solid white;
      box-shadow: 0 2px 5px rgba(0,0,0,0.3);
    ">${number}</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  });
};

// Custom icon for photo spots (camera icon in yellow)
const createPhotoIcon = () => {
  return L.divIcon({
    className: 'custom-photo-icon',
    html: `<div style="
      background-color: #FFD700;
      color: #333;
      border-radius: 50%;
      width: 28px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      border: 2px solid white;
      box-shadow: 0 2px 5px rgba(0,0,0,0.3);
    ">📷</div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
};

// Fetch real walking route from OSRM API
const fetchWalkingRoute = async (coordinates) => {
  try {
    // Convert coordinates to OSRM format: lng,lat;lng,lat
    const coordsString = coordinates
      .map(coord => `${coord[1]},${coord[0]}`)
      .join(';');

    const response = await fetch(
      `https://router.project-osrm.org/route/v1/foot/${coordsString}?overview=full&geometries=geojson`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch route');
    }

    const data = await response.json();

    if (data.code !== 'Ok' || !data.routes || data.routes.length === 0) {
      throw new Error('No route found');
    }

    // Extract route coordinates from GeoJSON
    const routeCoordinates = data.routes[0].geometry.coordinates.map(coord => [coord[1], coord[0]]);
    return routeCoordinates;
  } catch (error) {
    console.error('Error fetching route:', error);
    // Fallback to direct line if API fails
    return coordinates;
  }
};

const RouteMap = ({ locations, selectedLocation, onLocationSelect }) => {
  const center = [55.7558, 37.6173];
  const [routeCoordinates, setRouteCoordinates] = useState([]);

  useEffect(() => {
    const loadRoute = async () => {
      const coords = locations.map(loc => loc.coordinates);
      const walkingRoute = await fetchWalkingRoute(coords);
      setRouteCoordinates(walkingRoute);
    };

    loadRoute();
  }, [locations]);

  return (
    <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Yellow dashed route line (real walking route) */}
      {routeCoordinates.length > 0 && (
        <Polyline
          positions={routeCoordinates}
          color="#FFD700"
          weight={4}
          dashArray="10, 10"
          opacity={0.8}
        />
      )}

      {/* Location markers */}
      {locations.map((location) => (
        <Marker
          key={location.id}
          position={location.coordinates}
          icon={createLocationIcon(location.id)}
          eventHandlers={{
            click: () => onLocationSelect(location),
          }}
        >
          <Popup>
            <div style={{ minWidth: '220px' }}>
              <strong style={{ fontSize: '16px' }}>{location.name}</strong>
              <br />
              <small style={{ color: '#666' }}>{location.address}</small>
              <br />
              <small style={{ color: '#2196F3' }}>⏱ {location.timeRequired} мин</small>
              <br />
              <div style={{ marginTop: '8px', fontSize: '12px' }}>
                <strong>📷 Фото-споты:</strong>
                <ul style={{ margin: '4px 0 0 0', paddingLeft: '16px' }}>
                  {location.photoSpots.map((spot, idx) => (
                    <li key={idx}>{spot}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}

      {/* Photo spot markers (smaller yellow camera icons) */}
      {locations.map((location) => (
        <Marker
          key={`photo-${location.id}`}
          position={[location.coordinates[0] + 0.001, location.coordinates[1] + 0.001]}
          icon={createPhotoIcon()}
        >
          <Popup>
            <div style={{ minWidth: '180px' }}>
              <strong>📷 {location.name}</strong>
              <br />
              <small>Лучшие ракурсы:</small>
              <ul style={{ margin: '4px 0 0 0', paddingLeft: '16px', fontSize: '12px' }}>
                {location.photoSpots.map((spot, idx) => (
                  <li key={idx}>{spot}</li>
                ))}
              </ul>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default RouteMap;

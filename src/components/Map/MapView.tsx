import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import { useLocationStore } from '../../stores/locationStore';
import { useWeatherData } from '../../hooks/useWeatherData';
import 'leaflet/dist/leaflet.css';

// マップクリックハンドラーコンポーネント
function MapClickHandler() {
  const { setSelectedLocation, setData, setLoading, setError } = useLocationStore();
  const { fetchAllData } = useWeatherData();

  useMapEvents({
    click: async (e) => {
      const lat = e.latlng.lat;
      const lon = e.latlng.lng;

      // 地点を選択
      setSelectedLocation({ lat, lon });

      // データを取得
      setLoading(true);
      setError(null);
      try {
        const data = await fetchAllData({ lat, lon });
        setData(data);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : 'データの取得に失敗しました'
        );
      } finally {
        setLoading(false);
      }
    },
  });

  return null;
}

export const MapView = () => {
  const { selectedLocation } = useLocationStore();
  
  // デフォルト位置: 東京湾
  const defaultPosition: [number, number] = [35.6895, 139.6917];

  return (
    <div className="map-container" style={{ width: '100%', height: '100%', position: 'relative' }}>
      <MapContainer
        center={defaultPosition}
        zoom={10}
        style={{ width: '100%', height: '100%', zIndex: 0 }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
        />
        <MapClickHandler />
        {selectedLocation && (
          <Marker position={[selectedLocation.lat, selectedLocation.lon]}>
            <Popup>
              📍 選択地点<br />
              緯度: {selectedLocation.lat.toFixed(4)}<br />
              経度: {selectedLocation.lon.toFixed(4)}
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
};

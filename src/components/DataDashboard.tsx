import { useLocationStore } from '../stores/locationStore';
import { TideChart } from './Charts/TideChart';
import { WindChart } from './Charts/WindChart';
import { WaveChart } from './Charts/WaveChart';
import { TempChart } from './Charts/TempChart';
import { ChartSkeleton } from './Skeleton/ChartSkeleton';

export const DataDashboard = () => {
  const { data, loading, error, dataView, setDataView, selectedLocation } = useLocationStore();

  if (!selectedLocation) {
    return (
      <div className="dashboard-empty">
        <div className="empty-message">
          <h2>📍 地点を選択してください</h2>
          <p>マップ上の任意の地点をクリックすると、その地点の気象・潮汐データを表示します</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="dashboard">
        <div className="dashboard-header">
          <div className="location-info">
            <h2>📍 選択地点</h2>
            {selectedLocation.displayName && (
              <p className="location-name">{selectedLocation.displayName}</p>
            )}
            <p className="location-coords">
              緯度: {selectedLocation.lat.toFixed(4)}, 経度: {selectedLocation.lon.toFixed(4)}
            </p>
          </div>
          <div className="view-tabs">
            <button className="tab active">🌊 潮汐</button>
            <button className="tab">💨 風</button>
            <button className="tab">🌊 波</button>
            <button className="tab">🌡️ 気温</button>
          </div>
        </div>
        <div className="dashboard-content">
          <ChartSkeleton />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <h3>⚠️ エラー</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="location-info">
          <h2>📍 選択地点</h2>
          {selectedLocation.displayName && (
            <p className="location-name">{selectedLocation.displayName}</p>
          )}
          <p className="location-coords">
            緯度: {selectedLocation.lat.toFixed(4)}, 経度: {selectedLocation.lon.toFixed(4)}
          </p>
        </div>
        <div className="view-tabs">
          <button
            className={`tab ${dataView === 'tide' ? 'active' : ''}`}
            onClick={() => setDataView('tide')}
          >
            🌊 潮汐
          </button>
          <button
            className={`tab ${dataView === 'wind' ? 'active' : ''}`}
            onClick={() => setDataView('wind')}
          >
            💨 風
          </button>
          <button
            className={`tab ${dataView === 'wave' ? 'active' : ''}`}
            onClick={() => setDataView('wave')}
          >
            🌊 波
          </button>
          <button
            className={`tab ${dataView === 'temperature' ? 'active' : ''}`}
            onClick={() => setDataView('temperature')}
          >
            🌡️ 気温
          </button>
        </div>
      </div>

      <div className="dashboard-content">
        {dataView === 'tide' && data.tide && <TideChart data={data.tide} tidePhase={data.tidePhase} />}
        {dataView === 'wind' && data.weather && <WindChart data={data.weather} />}
        {dataView === 'wave' && data.marine && <WaveChart data={data.marine} />}
        {dataView === 'temperature' && data.weather && <TempChart data={data.weather} />}
      </div>
    </div>
  );
};

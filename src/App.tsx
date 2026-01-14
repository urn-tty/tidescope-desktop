import { MapView } from './components/Map/MapView';
import { DataDashboard } from './components/DataDashboard';
import { CalendarView } from './components/Calendar/CalendarView';
import { useLocationStore } from './stores/locationStore';
import './App.css';

function App() {
  const { viewMode, setViewMode } = useLocationStore();

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="header-title">
            <h1>🌊 TideScope</h1>
            <p>マリン・釣り向け気象・潮汐可視化ツール</p>
          </div>
          <div className="view-switcher">
            <button
              className={`view-btn ${viewMode === 'map' ? 'active' : ''}`}
              onClick={() => setViewMode('map')}
            >
              🗺️ マップビュー
            </button>
            <button
              className={`view-btn ${viewMode === 'calendar' ? 'active' : ''}`}
              onClick={() => setViewMode('calendar')}
            >
              📅 カレンダービュー
            </button>
          </div>
        </div>
      </header>
      <div className="app-content">
        {viewMode === 'map' ? (
          <>
            <div className="map-section">
              <MapView />
            </div>
            <div className="data-section">
              <DataDashboard />
            </div>
          </>
        ) : (
          <div className="calendar-full-section">
            <CalendarView />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

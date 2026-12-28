import { useState } from 'react';
import { route } from './data/route';
import Map from './components/Map';
import LocationList from './components/LocationList';
import LocationDetail from './components/LocationDetail';
import './App.css';

function App() {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [showDetail, setShowDetail] = useState(false);
  const [activeTab, setActiveTab] = useState('list');

  const handleLocationSelect = (location) => {
    setSelectedLocation(location);
    setShowDetail(true);
  };

  const totalTime = route.locations.reduce((sum, loc) => sum + loc.timeRequired, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      {/* Header */}
      <header
        style={{
          backgroundColor: '#2196F3',
          color: 'white',
          padding: '16px 20px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}
      >
        <h1 style={{ margin: 0, fontSize: '24px' }}>{route.name}</h1>
        <p style={{ margin: '4px 0 0 0', fontSize: '14px', opacity: 0.9 }}>
          {route.duration} • {route.distance} • {route.difficulty}
        </p>
      </header>

      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          backgroundColor: '#fff',
          borderBottom: '1px solid #ddd',
        }}
      >
        <button
          onClick={() => setActiveTab('list')}
          style={{
            flex: 1,
            padding: '12px',
            border: 'none',
            backgroundColor: activeTab === 'list' ? '#2196F3' : '#fff',
            color: activeTab === 'list' ? 'white' : '#666',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: activeTab === 'list' ? 'bold' : 'normal',
          }}
        >
          📍 Локации
        </button>
        <button
          onClick={() => setActiveTab('map')}
          style={{
            flex: 1,
            padding: '12px',
            border: 'none',
            backgroundColor: activeTab === 'map' ? '#2196F3' : '#fff',
            color: activeTab === 'map' ? 'white' : '#666',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: activeTab === 'map' ? 'bold' : 'normal',
          }}
        >
          🗺️ Карта
        </button>
        <button
          onClick={() => setActiveTab('info')}
          style={{
            flex: 1,
            padding: '12px',
            border: 'none',
            backgroundColor: activeTab === 'info' ? '#2196F3' : '#fff',
            color: activeTab === 'info' ? 'white' : '#666',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: activeTab === 'info' ? 'bold' : 'normal',
          }}
        >
          ℹ️ Инфо
        </button>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        {activeTab === 'list' && (
          <LocationList
            locations={route.locations}
            onLocationSelect={handleLocationSelect}
            selectedLocation={selectedLocation}
          />
        )}
        {activeTab === 'map' && (
          <Map
            locations={route.locations}
            selectedLocation={selectedLocation}
            onLocationSelect={handleLocationSelect}
          />
        )}
        {activeTab === 'info' && (
          <div style={{ padding: '20px', overflowY: 'auto', height: '100%' }}>
            <h2 style={{ marginBottom: '20px', color: '#333' }}>О маршруте</h2>

            <div style={{ backgroundColor: '#f5f5f5', padding: '16px', borderRadius: '8px', marginBottom: '20px' }}>
              <h3 style={{ margin: '0 0 12px 0', color: '#333' }}>Статистика</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                <div>
                  <span style={{ color: '#666', fontSize: '14px' }}>⏱ Длительность</span>
                  <div style={{ fontWeight: 'bold', color: '#333' }}>{route.duration}</div>
                </div>
                <div>
                  <span style={{ color: '#666', fontSize: '14px' }}>🚶 Дистанция</span>
                  <div style={{ fontWeight: 'bold', color: '#333' }}>{route.distance}</div>
                </div>
                <div>
                  <span style={{ color: '#666', fontSize: '14px' }}>❤️ Сложность</span>
                  <div style={{ fontWeight: 'bold', color: '#333' }}>{route.difficulty}</div>
                </div>
                <div>
                  <span style={{ color: '#666', fontSize: '14px' }}>📍 Локаций</span>
                  <div style={{ fontWeight: 'bold', color: '#333' }}>{route.locations.length}</div>
                </div>
              </div>
            </div>

            <div style={{ backgroundColor: '#e3f2fd', padding: '16px', borderRadius: '8px', marginBottom: '20px' }}>
              <h3 style={{ margin: '0 0 12px 0', color: '#333' }}>Общее время</h3>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2196F3' }}>
                {totalTime} минут ({Math.floor(totalTime / 60)}ч {totalTime % 60}м)
              </div>
            </div>

            <div style={{ backgroundColor: '#fff3e0', padding: '16px', borderRadius: '8px', marginBottom: '20px' }}>
              <h3 style={{ margin: '0 0 12px 0', color: '#333' }}>Советы</h3>
              <ul style={{ margin: 0, paddingLeft: '20px', color: '#555' }}>
                <li>👟 Наденьте удобную обувь</li>
                <li>💧 Возьмите воду с собой</li>
                <li>📷 Зарядите телефон для фото</li>
                <li>🌤️ Проверьте погоду перед выходом</li>
              </ul>
            </div>

            <div style={{ backgroundColor: '#f5f5f5', padding: '16px', borderRadius: '8px' }}>
              <h3 style={{ margin: '0 0 12px 0', color: '#333' }}>О маршруте</h3>
              <p style={{ margin: 0, color: '#555', lineHeight: '1.6' }}>
                Этот маршрут проходит по самым знаковым местам Москвы. Вы увидите Красную площадь,
                исторические улицы, современные парки и уютные бульвары. Идеально для первой прогулки
                по столице!
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {showDetail && (
        <LocationDetail location={selectedLocation} onClose={() => setShowDetail(false)} />
      )}
    </div>
  );
}

export default App;

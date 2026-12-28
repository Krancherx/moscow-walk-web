const LocationList = ({ locations, onLocationSelect, selectedLocation }) => {
  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: '20px' }}>
      <h2 style={{ marginBottom: '20px', color: '#333' }}>{locations[0]?.name ? 'Локации маршрута' : ''}</h2>
      {locations.map((location) => (
        <div
          key={location.id}
          onClick={() => onLocationSelect(location)}
          style={{
            backgroundColor: selectedLocation?.id === location.id ? '#e3f2fd' : '#fff',
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '15px',
            marginBottom: '12px',
            cursor: 'pointer',
            transition: 'all 0.2s',
            boxShadow: selectedLocation?.id === location.id ? '0 2px 8px rgba(0,0,0,0.15)' : '0 1px 3px rgba(0,0,0,0.1)',
          }}
          onMouseEnter={(e) => {
            if (selectedLocation?.id !== location.id) {
              e.target.style.boxShadow = '0 2px 8px rgba(0,0,0,0.15)';
            }
          }}
          onMouseLeave={(e) => {
            if (selectedLocation?.id !== location.id) {
              e.target.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
            }
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: '#2196F3',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                fontSize: '18px',
              }}
            >
              {location.id}
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: '0 0 5px 0', fontSize: '16px', color: '#333' }}>
                {location.name}
              </h3>
              <p style={{ margin: '0', fontSize: '12px', color: '#666' }}>
                {location.address}
              </p>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '12px',
                color: '#666',
              }}
            >
              <span>⏱</span>
              <span>{location.timeRequired} мин</span>
            </div>
          </div>
          {location.nextLocationDistance !== 'Финиш' ? (
            <div
              style={{
                marginTop: '10px',
                fontSize: '12px',
                color: '#4CAF50',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span>→</span>
              <span>Далее: {location.nextLocationDistance}</span>
            </div>
          ) : (
            <div
              style={{
                marginTop: '10px',
                fontSize: '12px',
                color: '#FF9800',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span>🏁</span>
              <span>Финиш маршрута</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default LocationList;

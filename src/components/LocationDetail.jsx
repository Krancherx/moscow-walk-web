const LocationDetail = ({ location, onClose }) => {
  if (!location) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '20px',
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          maxWidth: '500px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '24px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ margin: 0, color: '#333' }}>{location.name}</h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer',
              color: '#666',
              padding: '0',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ×
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '16px',
            fontSize: '14px',
            color: '#666',
          }}
        >
          <span>📍</span>
          <span>{location.address}</span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '20px',
            fontSize: '14px',
            color: '#2196F3',
          }}
        >
          <span>⏱</span>
          <span>Рекомендуемое время: {location.timeRequired} минут</span>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#333', fontSize: '16px' }}>Описание</h3>
          <p style={{ margin: 0, color: '#555', lineHeight: '1.6' }}>{location.description}</p>
        </div>

        <div style={{ marginBottom: '20px', backgroundColor: '#fff3e0', padding: '16px', borderRadius: '8px' }}>
          <h3 style={{ margin: '0 0 12px 0', color: '#333', fontSize: '16px' }}>⭐ Что посмотреть</h3>
          <ul style={{ margin: 0, paddingLeft: '20px', color: '#555' }}>
            {location.highlights.map((highlight, index) => (
              <li key={index} style={{ marginBottom: '6px' }}>
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <div style={{ marginBottom: '20px', backgroundColor: '#e8f5e9', padding: '16px', borderRadius: '8px' }}>
          <h3 style={{ margin: '0 0 12px 0', color: '#333', fontSize: '16px' }}>📷 Фото-споты</h3>
          <ul style={{ margin: 0, paddingLeft: '20px', color: '#555' }}>
            {location.photoSpots.map((spot, index) => (
              <li key={index} style={{ marginBottom: '6px' }}>
                {spot}
              </li>
            ))}
          </ul>
        </div>

        {location.nextLocationDistance !== 'Финиш' ? (
          <div style={{ backgroundColor: '#e3f2fd', padding: '16px', borderRadius: '8px' }}>
            <h3 style={{ margin: '0 0 8px 0', color: '#333', fontSize: '16px' }}>Следующая локация</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#555' }}>
              <span>→</span>
              <span>Расстояние: {location.nextLocationDistance}</span>
            </div>
          </div>
        ) : (
          <div style={{ backgroundColor: '#fff3e0', padding: '16px', borderRadius: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#FF9800' }}>
              <span>🏁</span>
              <span style={{ fontWeight: 'bold' }}>Финиш маршрута!</span>
            </div>
            <p style={{ margin: '8px 0 0 0', color: '#555' }}>
              Поздравляем с завершением прогулки!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LocationDetail;

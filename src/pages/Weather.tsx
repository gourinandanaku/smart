import { useState } from 'react'

// FR3: Weather forecasting — rainfall probability and temperature trends for irrigation planning
const mockForecast = [
  { day: 'Today', temp: 28, rain: 10, desc: 'Partly cloudy' },
  { day: 'Tomorrow', temp: 26, rain: 60, desc: 'Rain likely' },
  { day: 'Day 3', temp: 27, rain: 30, desc: 'Scattered showers' },
  { day: 'Day 4', temp: 29, rain: 5, desc: 'Sunny' },
  { day: 'Day 5', temp: 30, rain: 0, desc: 'Clear' },
]

export default function Weather() {
  const [forecast] = useState(mockForecast)

  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Weather Forecast</h1>
      <p style={{ color: 'var(--text-muted)' }}>
        Rainfall probability and temperature trends used for irrigation planning.
      </p>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem' }}>
        {forecast.map((f) => (
          <div key={f.day} className="card" style={{ minWidth: 140 }}>
            <div style={{ fontWeight: 600, marginBottom: '0.5rem' }}>{f.day}</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{f.temp}°C</div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{f.desc}</div>
            <div style={{ marginTop: '0.5rem' }}>
              Rain: <strong>{f.rain}%</strong>
              {f.rain > 50 && <span className="badge badge--warning" style={{ marginLeft: 6 }}>Skip irrigation</span>}
            </div>
          </div>
        ))}
      </div>
      <div className="card" style={{ marginTop: '1.5rem', maxWidth: 500 }}>
        <h3 style={{ marginTop: 0 }}>Irrigation recommendation</h3>
        <p style={{ margin: 0 }}>
          Tomorrow has 60% rain probability — consider delaying irrigation. Temperature trend is stable (26–30°C).
        </p>
      </div>
    </div>
  )
}

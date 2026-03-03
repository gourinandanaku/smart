import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

// FR1: Real-time soil moisture, temperature, humidity (IoT sensors)
// Mock real-time updates; replace with WebSocket/API later
const mockSensor = (base: number, range: number) =>
  (base + (Math.random() - 0.5) * range).toFixed(1)

export default function SensorDashboard() {
  const [searchParams] = useSearchParams()
  const plotId = searchParams.get('plot') || '1'
  const [sensors, setSensors] = useState({
    soilMoisture: 42,
    temperature: 28,
    humidity: 65,
    updated: new Date().toISOString(),
  })

  useEffect(() => {
    const t = setInterval(() => {
      setSensors({
        soilMoisture: Number(mockSensor(42, 8)),
        temperature: Number(mockSensor(28, 3)),
        humidity: Number(mockSensor(65, 10)),
        updated: new Date().toISOString(),
      })
    }, 3000)
    return () => clearInterval(t)
  }, [])

  const moistureStatus = sensors.soilMoisture < 30 ? 'low' : sensors.soilMoisture > 70 ? 'high' : 'ok'
  const tempStatus = sensors.temperature < 15 || sensors.temperature > 38 ? 'abnormal' : 'normal'

  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Real-time Sensors</h1>
      <p style={{ color: 'var(--text-muted)' }}>
        Plot #{plotId} — IoT sensor data (updates every few seconds). Connect your devices to see live data.
      </p>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem' }}>
        <div className="card" style={{ minWidth: 180 }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Soil moisture</div>
          <div style={{ fontSize: '2rem', fontWeight: 700 }}>{sensors.soilMoisture}%</div>
          <span className={`badge badge--${moistureStatus === 'low' ? 'danger' : moistureStatus === 'high' ? 'warning' : 'success'}`}>
            {moistureStatus}
          </span>
        </div>
        <div className="card" style={{ minWidth: 180 }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Temperature</div>
          <div style={{ fontSize: '2rem', fontWeight: 700 }}>{sensors.temperature}°C</div>
          <span className={`badge badge--${tempStatus === 'abnormal' ? 'warning' : 'success'}`}>
            {tempStatus}
          </span>
        </div>
        <div className="card" style={{ minWidth: 180 }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Humidity</div>
          <div style={{ fontSize: '2rem', fontWeight: 700 }}>{sensors.humidity}%</div>
          <span className="badge badge--success">ambient</span>
        </div>
      </div>
      <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
        Last updated: {new Date(sensors.updated).toLocaleTimeString()}
      </p>
    </div>
  )
}

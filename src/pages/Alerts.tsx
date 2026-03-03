import { useState } from 'react'

// FR6: Alerts for low soil moisture, predicted rainfall, abnormal temperature, detected diseases
type AlertType = 'moisture' | 'rainfall' | 'temperature' | 'disease'
const alertLabels: Record<AlertType, string> = {
  moisture: 'Low soil moisture',
  rainfall: 'Predicted rainfall',
  temperature: 'Abnormal temperature',
  disease: 'Crop disease detected',
}

const mockAlerts = [
  { id: '1', type: 'moisture' as AlertType, message: 'Plot 1 soil moisture at 22% (below 25%).', time: '10 min ago', read: false },
  { id: '2', type: 'rainfall' as AlertType, message: '60% rain predicted tomorrow — irrigation delayed.', time: '1 hr ago', read: true },
  { id: '3', type: 'temperature' as AlertType, message: 'Plot 2 temperature 39°C — above optimal range.', time: '2 hrs ago', read: false },
  { id: '4', type: 'disease' as AlertType, message: 'Leaf blight detected on Plot 1 tomato. See remedies in Disease Detection.', time: 'Yesterday', read: true },
]

export default function Alerts() {
  const [alerts, setAlerts] = useState(mockAlerts)
  const [filter, setFilter] = useState<AlertType | 'all'>('all')

  const filtered = filter === 'all' ? alerts : alerts.filter(a => a.type === filter)
  const unreadCount = alerts.filter(a => !a.read).length

  const markRead = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, read: true } : a))
  }

  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Alerts & Notifications</h1>
      <p style={{ color: 'var(--text-muted)' }}>
        Low soil moisture, predicted rainfall, abnormal temperature, and detected crop diseases.
      </p>
      <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <span>Filter:</span>
        {(['all', ...Object.keys(alertLabels)] as (AlertType | 'all')[]).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '0.35rem 0.75rem',
              background: filter === f ? 'var(--primary)' : 'var(--surface)',
              border: 'none',
              borderRadius: 6,
              color: 'white',
            }}
          >
            {f === 'all' ? 'All' : alertLabels[f]}
          </button>
        ))}
        {unreadCount > 0 && (
          <span className="badge badge--warning">{unreadCount} unread</span>
        )}
      </div>
      <ul style={{ listStyle: 'none', padding: 0, margin: '1rem 0 0' }}>
        {filtered.map(a => (
          <li
            key={a.id}
            className="card"
            style={{
              marginBottom: '0.75rem',
              opacity: a.read ? 0.85 : 1,
              borderLeft: `4px solid ${a.type === 'moisture' ? 'var(--danger)' : a.type === 'rainfall' ? 'var(--accent)' : a.type === 'temperature' ? 'var(--warning)' : 'var(--primary)'}`,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <span className="badge badge--success" style={{ marginRight: 8 }}>{alertLabels[a.type]}</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{a.time}</span>
                <p style={{ margin: '0.5rem 0 0' }}>{a.message}</p>
              </div>
              {!a.read && (
                <button
                  onClick={() => markRead(a.id)}
                  style={{ padding: '0.25rem 0.5rem', fontSize: '0.85rem', background: 'var(--surface-hover)', border: 'none', borderRadius: 4, color: 'var(--text-muted)' }}
                >
                  Mark read
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

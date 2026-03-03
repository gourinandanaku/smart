import { useState } from 'react'
import { Link } from 'react-router-dom'

// FR7: Multiple farm plots under one account with separate monitoring dashboards
const mockPlots = [
  { id: '1', name: 'North field', crop: 'Tomato', area: '2.5 ac', lastReading: '2 min ago' },
  { id: '2', name: 'South field', crop: 'Wheat', area: '5 ac', lastReading: '1 min ago' },
  { id: '3', name: 'East plot', crop: 'Rice', area: '1 ac', lastReading: '5 min ago' },
]

export default function FarmPlots() {
  const [plots] = useState(mockPlots)

  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Farm Plots</h1>
      <p style={{ color: 'var(--text-muted)' }}>
        Manage multiple plots; each has its own monitoring dashboard.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
        {plots.map(p => (
          <div key={p.id} className="card">
            <h3 style={{ marginTop: 0 }}>{p.name}</h3>
            <p style={{ margin: '0.5rem 0', color: 'var(--text-muted)' }}>Crop: {p.crop} · {p.area}</p>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>Last reading: {p.lastReading}</p>
            <Link
              to={`/sensors?plot=${p.id}`}
              style={{
                display: 'inline-block',
                marginTop: '1rem',
                padding: '0.5rem 1rem',
                background: 'var(--primary)',
                color: 'white',
                borderRadius: 6,
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              Open dashboard →
            </Link>
          </div>
        ))}
      </div>
      <button
        style={{
          marginTop: '1rem',
          padding: '0.5rem 1rem',
          background: 'var(--surface-hover)',
          border: '1px dashed var(--primary)',
          borderRadius: 6,
          color: 'var(--accent)',
        }}
      >
        + Add new plot
      </button>
    </div>
  )
}

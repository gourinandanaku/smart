import { useState } from 'react'
import { Link } from 'react-router-dom'

// FR7: Multiple farm plots under one account with separate monitoring dashboards
const mockPlots = [
  { id: '1', name: 'North field', crop: 'Tomato', area: '2.5 ac', lastReading: '2 min ago', location: 'Sector A', deviceId: 'DEV001' },
  { id: '2', name: 'South field', crop: 'Wheat', area: '5 ac', lastReading: '1 min ago', location: 'Sector B', deviceId: 'DEV002' },
  { id: '3', name: 'East plot', crop: 'Rice', area: '1 ac', lastReading: '5 min ago', location: 'Sector C', deviceId: 'DEV003' },
]

const crops = ['Tomato', 'Wheat', 'Rice', 'Corn', 'Soybean', 'Cotton', 'Potato']

export default function FarmPlots() {
  const [plots, setPlots] = useState(mockPlots)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    crop: '',
    location: '',
    deviceId: '',
  })

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.crop || !formData.location || !formData.deviceId) {
      alert('Please fill in all fields')
      return
    }
    const newPlot = {
      id: (plots.length + 1).toString(),
      ...formData,
      area: '2.5 ac',
      lastReading: 'Just now',
    }
    setPlots([...plots, newPlot])
    setFormData({ name: '', crop: '', location: '', deviceId: '' })
    setShowForm(false)
  }


  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Farm Plots</h1>
      <p style={{ color: 'var(--text-muted)' }}>
        Manage multiple plots; each has its own monitoring dashboard.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
        {plots.map(p => (
          <div key={p.id} className="card" style={{ position: 'relative' }}>
            <button
              onClick={() => {
                if (window.confirm(`Delete plot "${p.name}"? This cannot be undone.`)) {
                  setPlots(prev => prev.filter(x => x.id !== p.id))
                }
              }}
              style={{
                position: 'absolute',
                top: 8,
                right: 8,
                background: 'transparent',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                fontSize: '1.2rem',
                lineHeight: 1,
              }}
              title="Delete plot"
            >
              &times;
            </button>
            <h3 style={{ marginTop: 0 }}>{p.name}</h3>
            <p style={{ margin: '0.5rem 0', color: 'var(--text-muted)' }}>Crop: {p.crop} · {p.area}</p>
            <p style={{ margin: '0.5rem 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Location: {p.location}</p>
            <p style={{ margin: '0.5rem 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Device ID: {p.deviceId}</p>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>Last reading: {p.lastReading}</p>
            <Link
              to={`/sensors?plot=${p.id}&location=${encodeURIComponent(p.location)}&name=${encodeURIComponent(p.name)}`}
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
        onClick={() => setShowForm(true)}
        style={{
          marginTop: '1rem',
          padding: '0.5rem 1rem',
          background: 'var(--surface-hover)',
          border: '1px dashed var(--primary)',
          borderRadius: 6,
          color: 'var(--accent)',
          cursor: 'pointer',
        }}
      >
        + Add new plot
      </button>

      {showForm && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
          }}
          onClick={() => setShowForm(false)}
        >
          <div
            className="card"
            style={{ maxWidth: 420, padding: '1.5rem' }}
            onClick={e => e.stopPropagation()}
          >
            <h2 style={{ marginTop: 0 }}>Add New Plot</h2>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                  Plot Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                  placeholder="e.g., North field"
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    border: '1px solid var(--surface-hover)',
                    borderRadius: 6,
                    boxSizing: 'border-box',
                  }}
                />
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                  Crop Type
                </label>
                <select
                  name="crop"
                  value={formData.crop}
                  onChange={handleFormChange}
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    border: '1px solid var(--surface-hover)',
                    borderRadius: 6,
                    boxSizing: 'border-box',
                  }}
                >
                  <option value="">Select a crop</option>
                  {crops.map(crop => (
                    <option key={crop} value={crop}>
                      {crop}
                    </option>
                  ))}
                </select>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleFormChange}
                  placeholder="e.g., Sector A or GPS coordinates"
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    border: '1px solid var(--surface-hover)',
                    borderRadius: 6,
                    boxSizing: 'border-box',
                  }}
                />
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                  Device ID
                </label>
                <input
                  type="text"
                  name="deviceId"
                  value={formData.deviceId}
                  onChange={handleFormChange}
                  placeholder="e.g., DEV001"
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    border: '1px solid var(--surface-hover)',
                    borderRadius: 6,
                    boxSizing: 'border-box',
                  }}
                />
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button
                  type="submit"
                  style={{
                    flex: 1,
                    padding: '0.5rem 1rem',
                    background: 'var(--primary)',
                    color: 'white',
                    border: 'none',
                    borderRadius: 6,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Add Plot
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  style={{
                    flex: 1,
                    padding: '0.5rem 1rem',
                    background: 'var(--surface-hover)',
                    color: 'var(--text)',
                    border: 'none',
                    borderRadius: 6,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

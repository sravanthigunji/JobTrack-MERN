import { useState, useEffect } from 'react'
import './App.css'

const initialFormData = {
  company: '',
  role: '',
  location: '',
  appliedDate: '',
  status: 'Applied',
  jobUrl: '',
  description: '',
  notes: ''
}

function App() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [loadError, setLoadError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState(initialFormData)

  const [defaultStatus, setDefaultStatus] = useState(
    () => localStorage.getItem('jobTrackDefaultStatus') || 'Applied'
  )

  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem('jobTrackDarkMode') === 'true'
  )

  // Fetch applications
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setLoading(true)
        setLoadError('')

        const response = await fetch('/api/applications')
        const result = await response.json()

        if (!response.ok) {
          throw new Error(result.message || 'Failed to load applications')
        }

        setApplications(result.data || [])
      } catch (error) {
        console.error('Fetch Error:', error)
        setLoadError('Unable to load applications. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchApplications()
  }, [])

  // Save default status
  useEffect(() => {
    localStorage.setItem('jobTrackDefaultStatus', defaultStatus)
  }, [defaultStatus])

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem('jobTrackDarkMode', darkMode)
  }, [darkMode])

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Add application form
  const handleAdd = () => {
    setEditingId(null)
    setFormData({
      ...initialFormData,
      status: defaultStatus
    })
    setShowForm(true)
  }

  // Edit application
  const handleEdit = (app) => {
    setEditingId(app._id)

    setFormData({
      company: app.company || '',
      role: app.role || '',
      location: app.location || '',
      appliedDate: app.appliedDate
        ? new Date(app.appliedDate).toISOString().split('T')[0]
        : '',
      status: app.status || 'Applied',
      jobUrl: app.jobUrl || '',
      description: app.description || '',
      notes: app.notes || ''
    })

    setShowForm(true)
  }

  // Save application
  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      setSaving(true)

      const url = editingId
        ? `/api/applications/${editingId}`
        : '/api/applications'

      const response = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to save application')
      }

      if (editingId) {
        setApplications(prev =>
          prev.map(app =>
            app._id === editingId ? result.data : app
          )
        )
        alert('Application updated successfully!')
      } else {
        setApplications(prev => [result.data, ...prev])
        alert('Application added successfully!')
      }

      setFormData(initialFormData)
      setEditingId(null)
      setShowForm(false)

    } catch (error) {
      console.error(error)
      alert(error.message)
    } finally {
      setSaving(false)
    }
  }

  // Delete application
  const handleDelete = async (id) => {
    if (deletingId === id) return

    const confirmed = window.confirm(
      'Are you sure you want to delete this application?'
    )

    if (!confirmed) return

    try {
      setDeletingId(id)

      const response = await fetch(`/api/applications/${id}`, {
        method: 'DELETE'
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to delete application')
      }

      setApplications(prev =>
        prev.filter(app => app._id !== id)
      )

      alert('Application deleted successfully!')

    } catch (error) {
      console.error('Delete Error:', error)
      alert(error.message || 'Unable to delete application')
    } finally {
      setDeletingId(null)
    }
  }

  // Close form
  const handleCloseForm = () => {
    setShowForm(false)
    setEditingId(null)
    setFormData(initialFormData)
  }

  // Filter applications
  const filteredApplications = [...applications]
    .filter(app => {
      const matchesSearch =
        (app.company || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (app.role || '').toLowerCase().includes(searchTerm.toLowerCase())

      const matchesStatus =
        statusFilter === 'All' || app.status === statusFilter

      return matchesSearch && matchesStatus
    })
    .sort((a, b) =>
      new Date(b.appliedDate) - new Date(a.appliedDate)
    )

  const analyticsData = [
    {
      label: 'Applied',
      count: applications.filter(app => app.status === 'Applied').length,
      color: '#3b82f6'
    },
    {
      label: 'Interview',
      count: applications.filter(app => app.status === 'Interview').length,
      color: '#a855f7'
    },
    {
      label: 'Selected',
      count: applications.filter(app => app.status === 'Selected').length,
      color: '#16a34a'
    },
    {
      label: 'Rejected',
      count: applications.filter(app => app.status === 'Rejected').length,
      color: '#ef4444'
    }
  ]

  const maxCount = Math.max(
    ...analyticsData.map(item => item.count),
    1
  )

  return (
    <div className={`app ${darkMode ? 'dark-mode' : ''}`}>

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>🌿 JobTrack</h2>

        <nav>
          <a href="#dashboard">▦ Dashboard</a>
          <a href="#applications">📋 Applications</a>
          <a href="#analytics">📊 Analytics</a>
          <a href="#settings">⚙ Settings</a>
        </nav>

        <div className="sidebar-bottom">
          <p>Stay focused!</p>
          <small>Your next opportunity is waiting.</small>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content" id="dashboard">

        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Track your career journey.</p>
          </div>
          <div className="profile">👤</div>
        </header>

        {/* Welcome */}
        <section className="welcome">
          <div>
            <h2>Your career journey starts here!</h2>
            <p>
              Keep track of every opportunity and move closer to your goals.
            </p>
          </div>
          <span className="welcome-icon">🌱</span>
        </section>

        {/* Dashboard Statistics */}
        <section className="stats">

          <div className="stat-card">
            <span>📁 Total Applications</span>
            <h2>{applications.length}</h2>
            <p>Applications tracked</p>
          </div>

          <div className="stat-card">
            <span>💬 Interviews</span>
            <h2>{analyticsData[1].count}</h2>
            <p>Interview opportunities</p>
          </div>

          <div className="stat-card">
            <span>🎉 Selected</span>
            <h2>{analyticsData[2].count}</h2>
            <p>Successful applications</p>
          </div>

          <div className="stat-card">
            <span>📌 Rejected</span>
            <h2>{analyticsData[3].count}</h2>
            <p>Closed applications</p>
          </div>

        </section>

        {/* Analytics */}
        <section className="applications" id="analytics">

          <div className="section-heading">
            <div>
              <h2>Application Analytics</h2>
              <p>Visual overview of your application progress</p>
            </div>
          </div>

          <div style={{
            background: 'var(--analytics-bg, #f8fff8)',
            borderRadius: '14px',
            padding: '24px',
            marginTop: '18px'
          }}>

            {analyticsData.map(item => (
              <div key={item.label} style={{ marginBottom: '22px' }}>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '8px',
                  color: 'var(--text-color, #355b43)',
                  fontWeight: '600'
                }}>
                  <span>{item.label}</span>
                  <span>{item.count}</span>
                </div>

                <div style={{
                  width: '100%',
                  height: '14px',
                  background: '#e3eee4',
                  borderRadius: '20px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: `${(item.count / maxCount) * 100}%`,
                    height: '100%',
                    background: item.color,
                    borderRadius: '20px',
                    transition: 'width 0.3s ease'
                  }} />
                </div>

              </div>
            ))}

            <p style={{
              margin: '4px 0 0',
              color: '#718477',
              fontSize: '13px'
            }}>
              Analytics update automatically when applications change.
            </p>

          </div>
        </section>

        {/* Applications */}
        <section className="applications" id="applications">

          <div className="section-heading">
            <div>
              <h2>Recent Applications</h2>
              <p>Your latest job application updates</p>
            </div>

            <button className="add-btn" onClick={handleAdd}>
              + Add Application
            </button>
          </div>

          {/* Search and Filter */}
          <div className="search-box">

            <input
              type="text"
              placeholder="Search by company or job role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>

          </div>

          {loading ? (

            <div className="empty-state">
              <h3>Loading applications...</h3>
            </div>

          ) : loadError ? (

            <div className="empty-state">
              <h3>{loadError}</h3>
              <button onClick={() => window.location.reload()}>
                Retry
              </button>
            </div>

          ) : applications.length === 0 ? (

            <div className="empty-state">
              <span>🌿</span>
              <h3>No applications yet</h3>
              <p>Your job applications will appear here.</p>
            </div>

          ) : filteredApplications.length === 0 ? (

            <div className="empty-state">
              <span>🔍</span>
              <h3>No matching applications</h3>
              <p>Try another search or status filter.</p>
            </div>

          ) : (

            <div className="application-list">
              {filteredApplications.map(app => (

                <div className="application-card" key={app._id}>

                  <div className="application-details">
                    <h3>Company: {app.company}</h3>

                    <p><strong>Role:</strong> {app.role}</p>

                    <p>
                      <strong>Location:</strong> {app.location || 'Not specified'}
                    </p>

                    <small>
                      Applied: {new Date(app.appliedDate).toLocaleDateString()}
                    </small>

                    {app.description && (
                      <p><strong>Description:</strong> {app.description}</p>
                    )}

                    {app.notes && (
                      <p><strong>Notes:</strong> {app.notes}</p>
                    )}

                    {app.jobUrl && (
                      <p>
                        <a
                          href={app.jobUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View Job Posting ↗
                        </a>
                      </p>
                    )}
                  </div>

                  <div className="application-actions">
                    <span className={`status ${app.status.toLowerCase()}`}>
                      {app.status}
                    </span>

                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(app)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(app._id)}
                      disabled={deletingId === app._id}
                    >
                      {deletingId === app._id ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>

                </div>
              ))}
            </div>
          )}

        </section>

        {/* Add / Edit Form */}
        {showForm && (
          <div className="form-overlay">

            <div className="application-form">
              <h2>
                {editingId ? 'Edit Application' : 'Add New Application'}
              </h2>

              <form onSubmit={handleSubmit}>

                <label>Company Name</label>
                <input
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                />

                <label>Job Role</label>
                <input
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                />

                <label>Location</label>
                <input
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                />

                <label>Applied Date</label>
                <input
                  type="date"
                  name="appliedDate"
                  value={formData.appliedDate}
                  onChange={handleChange}
                  required
                />

                <label>Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Applied">Applied</option>
                  <option value="Interview">Interview</option>
                  <option value="Selected">Selected</option>
                  <option value="Rejected">Rejected</option>
                </select>

                <label>Job URL</label>
                <input
                  type="url"
                  name="jobUrl"
                  value={formData.jobUrl}
                  onChange={handleChange}
                />

                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                />

                <label>Notes</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                />

                <div className="form-actions">
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={handleCloseForm}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="add-btn"
                    disabled={saving}
                  >
                    {saving
                      ? 'Saving...'
                      : editingId
                        ? 'Update Application'
                        : 'Save Application'}
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

        {/* Settings */}
        <section className="applications" id="settings">

          <div className="section-heading">
            <div>
              <h2>Settings</h2>
              <p>Customize your JobTrack experience</p>
            </div>
          </div>

          <div style={{
            background: 'var(--analytics-bg, #f8fff8)',
            color: 'var(--text-color, #355b43)',
            padding: '24px',
            borderRadius: '14px',
            marginTop: '18px'
          }}>

            <div style={{ marginBottom: '25px' }}>
              <h3>Default Application Status</h3>
              <p>Choose the default status for new applications.</p>

              <select
                value={defaultStatus}
                onChange={(e) => setDefaultStatus(e.target.value)}
                style={{
                  padding: '10px',
                  borderRadius: '8px',
                  marginTop: '10px',
                  border: '1px solid #c7dfca'
                }}
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <hr />

            <div style={{ marginTop: '25px' }}>
              <h3>Appearance</h3>

              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginTop: '12px'
              }}>
                <input
                  type="checkbox"
                  checked={darkMode}
                  onChange={(e) => setDarkMode(e.target.checked)}
                />
                Enable Dark Mode
              </label>
            </div>

            <hr />

            <div style={{ marginTop: '25px' }}>
              <h3>Application Information</h3>
              <p><strong>App Name:</strong> JobTrack</p>
              <p><strong>Version:</strong> 1.0.0</p>
              <p>
                <strong>Technologies:</strong> MongoDB, Express.js, React.js, Node.js
              </p>
            </div>

          </div>
        </section>

        <footer>Made for your next career opportunity 💚</footer>

      </main>
    </div>
  )
}

export default App
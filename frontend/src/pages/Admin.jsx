import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchAllQueries, updateQueryStatus, deleteQuery,
  setAdminAuth, logoutAdmin,
} from '../store/slices/adminSlice'
import {
  LogIn, LogOut, RefreshCw, Trash2, Phone, Mail,
  CheckCircle, Clock, Users, Filter, Eye, X, ChevronDown,
  LayoutDashboard, AlertCircle,
} from 'lucide-react'

/* ── Login Screen ── */
function LoginScreen({ onLogin }) {
  const [secret, setSecret] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/queries', {
        headers: { 'x-admin-secret': secret },
      })
      if (!res.ok) throw new Error('Invalid credentials')
      onLogin(secret)
    } catch {
      setError('Invalid admin secret. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <span className="font-serif text-4xl font-bold text-white block">CLASSY</span>
          <span className="text-gold font-sans text-[10px] tracking-[0.5em] uppercase">Admin Dashboard</span>
        </div>
        <div className="bg-charcoal border border-zinc-800 p-8">
          <div className="flex items-center gap-3 mb-8 pb-5 border-b border-zinc-800">
            <div className="w-10 h-10 border border-gold/30 flex items-center justify-center">
              <LogIn size={18} className="text-gold" />
            </div>
            <div>
              <h2 className="font-serif text-xl text-white">Admin Access</h2>
              <p className="text-zinc-500 text-xs font-sans">Enter your admin secret key</p>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="flex items-center gap-3 p-3 bg-red-950 border border-red-800 text-red-300 text-sm font-sans">
                <AlertCircle size={15} />
                {error}
              </div>
            )}
            <div>
              <label className="block text-xs text-zinc-400 uppercase tracking-widest font-sans mb-2">
                Admin Secret Key
              </label>
              <input
                type="password"
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
                placeholder="Enter secret key..."
                required
                className="input-gold"
              />
              <p className="text-zinc-600 text-xs mt-1 font-sans">Default: classy-admin-2024</p>
            </div>
            <button type="submit" disabled={loading} className="btn-gold w-full justify-center py-3">
              {loading ? 'Verifying...' : 'Access Dashboard'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

/* ── Detail Modal ── */
function QueryModal({ query, onClose, onStatusChange, secret }) {
  const dispatch = useDispatch()

  const toggle = () => {
    dispatch(updateQueryStatus({
      id: query._id,
      status: query.status === 'Pending' ? 'Contacted' : 'Pending',
      secret,
    }))
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-xl bg-charcoal border border-zinc-700 shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-zinc-800">
          <h3 className="font-serif text-xl text-white">Inquiry Details</h3>
          <button onClick={onClose} className="text-zinc-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <InfoField label="Full Name" value={query.name} />
            <InfoField label="Service" value={query.serviceType} />
            <InfoField
              label="Email"
              value={query.email}
              href={`mailto:${query.email}`}
              icon={<Mail size={12} className="text-gold" />}
            />
            <InfoField
              label="Phone"
              value={query.phone}
              href={`tel:${query.phone}`}
              icon={<Phone size={12} className="text-gold" />}
            />
            <InfoField label="Event Date" value={new Date(query.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} />
            <InfoField label="Passengers" value={`${query.passengers} passengers`} />
          </div>
          {query.message && (
            <div>
              <p className="text-zinc-500 text-xs uppercase tracking-widest font-sans mb-2">Message</p>
              <p className="text-zinc-300 text-sm font-sans leading-relaxed bg-black p-4 border border-zinc-800">
                {query.message}
              </p>
            </div>
          )}
          <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
            <span className="text-zinc-500 text-xs font-sans">
              Submitted: {new Date(query.createdAt).toLocaleString()}
            </span>
            <div className="flex items-center gap-3">
              <span className={`text-xs px-3 py-1 font-sans font-semibold uppercase tracking-wider ${query.status === 'Contacted' ? 'bg-emerald-900/50 text-emerald-300 border border-emerald-700' : 'bg-amber-900/50 text-amber-300 border border-amber-700'}`}>
                {query.status}
              </span>
              <button onClick={toggle} className="btn-gold py-1.5 px-4 text-xs">
                Toggle Status
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function InfoField({ label, value, href, icon }) {
  return (
    <div>
      <p className="text-zinc-500 text-xs uppercase tracking-widest font-sans mb-1">{label}</p>
      {href ? (
        <a href={href} className="flex items-center gap-1.5 text-gold text-sm font-sans hover:underline">
          {icon}
          {value}
        </a>
      ) : (
        <p className="text-white text-sm font-sans">{value}</p>
      )}
    </div>
  )
}

/* ── Main Dashboard ── */
export default function Admin() {
  const dispatch = useDispatch()
  const { queries, loading, error, authenticated, secret } = useSelector((s) => s.admin)
  const [filterStatus, setFilterStatus] = useState('')
  const [selectedQuery, setSelectedQuery] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  // Restore session
  useEffect(() => {
    const saved = localStorage.getItem('adminSecret')
    if (saved && !authenticated) {
      dispatch(setAdminAuth(saved))
      dispatch(fetchAllQueries({ secret: saved, status: '' }))
    }
  }, [])

  const handleLogin = (sec) => {
    dispatch(setAdminAuth(sec))
    dispatch(fetchAllQueries({ secret: sec, status: '' }))
  }

  const handleRefresh = () => dispatch(fetchAllQueries({ secret, status: filterStatus }))

  const handleFilter = (status) => {
    setFilterStatus(status)
    dispatch(fetchAllQueries({ secret, status }))
  }

  const handleDelete = (id) => {
    dispatch(deleteQuery({ id, secret }))
    setDeleteConfirm(null)
  }

  const handleToggleStatus = (q) => {
    dispatch(updateQueryStatus({
      id: q._id,
      status: q.status === 'Pending' ? 'Contacted' : 'Pending',
      secret,
    }))
  }

  if (!authenticated) return <LoginScreen onLogin={handleLogin} />

  const pending = queries.filter((q) => q.status === 'Pending').length
  const contacted = queries.filter((q) => q.status === 'Contacted').length

  return (
    <div className="min-h-screen bg-black">
      {/* Top Bar */}
      <div className="bg-charcoal border-b border-zinc-800 px-6 py-4 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-4">
          <div>
            <span className="font-serif text-xl text-white">CLASSY</span>
            <span className="text-gold text-[10px] font-sans tracking-widest uppercase ml-2">Admin</span>
          </div>
          <div className="hidden md:flex items-center gap-2 text-zinc-500">
            <LayoutDashboard size={14} />
            <span className="text-xs font-sans">Inquiry Dashboard</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleRefresh}
            className="flex items-center gap-2 text-zinc-400 hover:text-white text-xs font-sans border border-zinc-700 px-3 py-2 hover:border-zinc-500 transition-colors"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
          <button
            onClick={() => dispatch(logoutAdmin())}
            className="flex items-center gap-2 text-zinc-400 hover:text-red-400 text-xs font-sans border border-zinc-700 px-3 py-2 hover:border-red-800 transition-colors"
          >
            <LogOut size={13} />
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Inquiries', value: queries.length, icon: Users, color: 'text-blue-400' },
            { label: 'Pending', value: pending, icon: Clock, color: 'text-amber-400' },
            { label: 'Contacted', value: contacted, icon: CheckCircle, color: 'text-emerald-400' },
            { label: 'Response Rate', value: queries.length ? `${Math.round((contacted / queries.length) * 100)}%` : '—', icon: LayoutDashboard, color: 'text-gold' },
          ].map((stat) => (
            <div key={stat.label} className="bg-charcoal border border-zinc-800 p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-zinc-500 text-xs uppercase tracking-widest font-sans">{stat.label}</p>
                <stat.icon size={16} className={stat.color} />
              </div>
              <p className={`font-display text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="flex items-center gap-3 mb-6">
          <Filter size={14} className="text-zinc-500" />
          {['', 'Pending', 'Contacted'].map((status) => (
            <button
              key={status}
              onClick={() => handleFilter(status)}
              className={`text-xs font-sans px-4 py-2 border transition-colors ${
                filterStatus === status
                  ? 'border-gold text-gold bg-gold/10'
                  : 'border-zinc-700 text-zinc-400 hover:border-zinc-500'
              }`}
            >
              {status === '' ? 'All Inquiries' : status}
            </button>
          ))}
          <span className="ml-auto text-zinc-600 text-xs font-sans">{queries.length} records</span>
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-center gap-3 p-4 bg-red-950 border border-red-800 text-red-300 text-sm font-sans mb-6">
            <AlertCircle size={16} />
            {error}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="text-center py-16 text-zinc-500">
            <RefreshCw size={24} className="animate-spin mx-auto mb-3 text-gold" />
            <p className="font-sans text-sm">Loading inquiries...</p>
          </div>
        )}

        {/* Empty */}
        {!loading && queries.length === 0 && (
          <div className="text-center py-20 border border-zinc-800">
            <Users size={40} className="text-zinc-700 mx-auto mb-4" />
            <p className="text-zinc-500 font-sans">No inquiries found.</p>
          </div>
        )}

        {/* Table - desktop */}
        {!loading && queries.length > 0 && (
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-charcoal border border-zinc-800">
                  {['#', 'Name', 'Contact', 'Service', 'Date', 'Passengers', 'Status', 'Actions'].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs text-zinc-400 uppercase tracking-widest font-sans border-b border-zinc-800">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {queries.map((q, i) => (
                  <tr
                    key={q._id}
                    className="border-b border-zinc-900 hover:bg-zinc-900/50 transition-colors group"
                  >
                    <td className="px-4 py-4 text-zinc-600 text-xs font-sans">{i + 1}</td>
                    <td className="px-4 py-4">
                      <div>
                        <p className="text-white text-sm font-sans font-medium">{q.name}</p>
                        <p className="text-zinc-600 text-xs mt-0.5">{new Date(q.createdAt).toLocaleDateString()}</p>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="space-y-1">
                        <a href={`mailto:${q.email}`} className="flex items-center gap-1.5 text-gold text-xs font-sans hover:underline">
                          <Mail size={11} /> {q.email}
                        </a>
                        <a href={`tel:${q.phone}`} className="flex items-center gap-1.5 text-gold text-xs font-sans hover:underline">
                          <Phone size={11} /> {q.phone}
                        </a>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-zinc-300 text-xs font-sans">{q.serviceType}</td>
                    <td className="px-4 py-4 text-zinc-300 text-xs font-sans">
                      {new Date(q.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-4 py-4 text-zinc-300 text-xs font-sans text-center">{q.passengers}</td>
                    <td className="px-4 py-4">
                      <button
                        onClick={() => handleToggleStatus(q)}
                        className={`text-xs px-3 py-1.5 font-sans font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                          q.status === 'Contacted'
                            ? 'bg-emerald-900/30 text-emerald-300 border-emerald-700 hover:bg-emerald-900/60'
                            : 'bg-amber-900/30 text-amber-300 border-amber-700 hover:bg-amber-900/60'
                        }`}
                      >
                        {q.status}
                      </button>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedQuery(q)}
                          className="text-zinc-400 hover:text-white p-1.5 hover:bg-zinc-700 transition-colors"
                          title="View details"
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(q._id)}
                          className="text-zinc-400 hover:text-red-400 p-1.5 hover:bg-red-900/20 transition-colors"
                          title="Delete inquiry"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Cards - mobile */}
        {!loading && queries.length > 0 && (
          <div className="md:hidden space-y-4">
            {queries.map((q) => (
              <div key={q._id} className="bg-charcoal border border-zinc-800 p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-white font-sans font-semibold">{q.name}</p>
                    <p className="text-zinc-500 text-xs mt-0.5">{q.serviceType}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 font-sans font-semibold uppercase ${
                    q.status === 'Contacted'
                      ? 'bg-emerald-900/30 text-emerald-300 border border-emerald-700'
                      : 'bg-amber-900/30 text-amber-300 border border-amber-700'
                  }`}>
                    {q.status}
                  </span>
                </div>
                <div className="space-y-1.5 mb-4">
                  <a href={`mailto:${q.email}`} className="flex items-center gap-2 text-gold text-xs">
                    <Mail size={12} /> {q.email}
                  </a>
                  <a href={`tel:${q.phone}`} className="flex items-center gap-2 text-gold text-xs">
                    <Phone size={12} /> {q.phone}
                  </a>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
                  <span className="text-zinc-500 text-xs">{new Date(q.date).toLocaleDateString()}</span>
                  <div className="flex gap-2">
                    <button onClick={() => handleToggleStatus(q)} className="text-xs border border-zinc-600 px-3 py-1.5 text-zinc-300 hover:border-gold transition-colors">
                      Toggle
                    </button>
                    <button onClick={() => setSelectedQuery(q)} className="text-xs border border-zinc-600 px-3 py-1.5 text-zinc-300 hover:border-gold transition-colors">
                      View
                    </button>
                    <button onClick={() => setDeleteConfirm(q._id)} className="text-xs border border-zinc-600 px-3 py-1.5 text-zinc-300 hover:border-red-700 transition-colors">
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedQuery && (
        <QueryModal
          query={queries.find((q) => q._id === selectedQuery._id) || selectedQuery}
          onClose={() => setSelectedQuery(null)}
          secret={secret}
        />
      )}

      {/* Delete Confirm */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
          <div className="bg-charcoal border border-red-900 p-8 max-w-sm w-full text-center">
            <Trash2 size={32} className="text-red-400 mx-auto mb-4" />
            <h3 className="font-serif text-xl text-white mb-2">Delete Inquiry?</h3>
            <p className="text-zinc-400 text-sm font-sans mb-6">This action cannot be undone. The inquiry will be permanently removed.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 border border-zinc-700 text-zinc-300 py-2.5 text-sm font-sans hover:border-zinc-500 transition-colors">
                Cancel
              </button>
              <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 bg-red-900 border border-red-700 text-red-200 py-2.5 text-sm font-sans hover:bg-red-800 transition-colors">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

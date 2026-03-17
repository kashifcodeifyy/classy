import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { submitQuery, resetQueryState } from '../store/slices/querySlice'
import { Send, CheckCircle, AlertCircle, Loader } from 'lucide-react'

const SERVICE_TYPES = [
  'Limousine Bus', 'Executive Sedan', 'Party Bus',
  'Wedding Package', 'Corporate Transfer', 'Airport Transfer',
  'Prom / Special Event', 'Other',
]

const initialForm = {
  name: '', email: '', phone: '',
  serviceType: '', date: '', passengers: '', message: '',
}

export default function InquiryForm({ compact = false }) {
  const dispatch = useDispatch()
  const { loading, success, error } = useSelector((state) => state.queries)
  const [form, setForm] = useState(initialForm)

  useEffect(() => {
    if (success) {
      setForm(initialForm)
      const timer = setTimeout(() => dispatch(resetQueryState()), 6000)
      return () => clearTimeout(timer)
    }
  }, [success, dispatch])

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(submitQuery(form))
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Success state */}
      {success && (
        <div className="flex items-start gap-3 p-4 bg-emerald-950 border border-emerald-700 text-emerald-300">
          <CheckCircle size={20} className="shrink-0 mt-0.5" />
          <div>
            <p className="font-sans text-sm font-semibold">Inquiry Submitted!</p>
            <p className="font-sans text-xs mt-0.5 text-emerald-400">
              Thank you! Our team will reach out to you within 24 hours.
            </p>
          </div>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="flex items-start gap-3 p-4 bg-red-950 border border-red-700 text-red-300">
          <AlertCircle size={20} className="shrink-0 mt-0.5" />
          <p className="font-sans text-sm">{error}</p>
        </div>
      )}

      {/* Row: Name + Email */}
      <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
        <div>
          <label className="block text-xs text-zinc-400 uppercase tracking-widest font-sans mb-2">
            Full Name <span className="text-gold">*</span>
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="John Doe"
            className="input-gold"
          />
        </div>
        <div>
          <label className="block text-xs text-zinc-400 uppercase tracking-widest font-sans mb-2">
            Email Address <span className="text-gold">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="john@example.com"
            className="input-gold"
          />
        </div>
      </div>

      {/* Row: Phone + Service */}
      <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
        <div>
          <label className="block text-xs text-zinc-400 uppercase tracking-widest font-sans mb-2">
            Phone Number <span className="text-gold">*</span>
          </label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
            placeholder="+1 (555) 000-0000"
            className="input-gold"
          />
        </div>
        <div>
          <label className="block text-xs text-zinc-400 uppercase tracking-widest font-sans mb-2">
            Service Type <span className="text-gold">*</span>
          </label>
          <select
            name="serviceType"
            value={form.serviceType}
            onChange={handleChange}
            required
            className="input-gold appearance-none cursor-pointer"
          >
            <option value="" disabled>Select a service</option>
            {SERVICE_TYPES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Row: Date + Passengers */}
      <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
        <div>
          <label className="block text-xs text-zinc-400 uppercase tracking-widest font-sans mb-2">
            Event Date <span className="text-gold">*</span>
          </label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
            min={today}
            className="input-gold"
          />
        </div>
        <div>
          <label className="block text-xs text-zinc-400 uppercase tracking-widest font-sans mb-2">
            No. of Passengers <span className="text-gold">*</span>
          </label>
          <input
            type="number"
            name="passengers"
            value={form.passengers}
            onChange={handleChange}
            required
            min="1"
            max="150"
            placeholder="e.g. 20"
            className="input-gold"
          />
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="block text-xs text-zinc-400 uppercase tracking-widest font-sans mb-2">
          Additional Details
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={compact ? 3 : 5}
          placeholder="Tell us about your event, pickup location, special requests..."
          className="input-gold resize-none"
        />
      </div>

      <button type="submit" disabled={loading} className="btn-gold w-full justify-center gap-3 py-4">
        {loading ? (
          <>
            <Loader size={16} className="animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send size={16} />
            Submit Inquiry
          </>
        )}
      </button>
    </form>
  )
}

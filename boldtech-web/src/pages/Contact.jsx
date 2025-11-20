import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    budget: '',
    timeline: '',
    details: '',
    contactMethods: [],
  })
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState(null)

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

  function handleChange(e) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  function handleCheckbox(e) {
    const { name, checked } = e.target
    setForm((f) => {
      const set = new Set(f.contactMethods)
      if (checked) set.add(name)
      else set.delete(name)
      return { ...f, contactMethods: Array.from(set) }
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setMessage(null)
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error || 'Submission failed')
      }
      setMessage({ type: 'success', text: 'Thanks! We will reach out shortly.' })
      setForm({ name: '', email: '', phone: '', projectType: '', budget: '', timeline: '', details: '', contactMethods: [] })
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="section">
      <div className="container grid md:grid-cols-2 gap-8">
        {/* Left: Info */}
        <div>
          <h1 className="section-title">Contact Us</h1>
          <ul className="mt-4 space-y-2 text-gray-700">
            <li><strong>Phone:</strong> 0240819270</li>
            <li><strong>Email:</strong> boldkojonyarko@gmail.com</li>
            <li><strong>Locations:</strong> Accra & Ho</li>
            <li><strong>Working Hours:</strong> Mon–Fri, 9am–5pm</li>
          </ul>
          <a href="https://wa.me/233240819270" target="_blank" rel="noreferrer" className="btn btn-accent mt-4">WhatsApp</a>
          <div className="mt-4 flex gap-3 text-sm text-gray-600">
            <span>Facebook</span><span>Twitter</span><span>LinkedIn</span>
          </div>
        </div>
        {/* Right: Form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          {message && (
            <div className={`rounded-md p-3 ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
              {message.text}
            </div>
          )}
          <div className="grid sm:grid-cols-2 gap-4">
            <input required name="name" value={form.name} onChange={handleChange} placeholder="Name" className="w-full rounded-md border p-2" />
            <input required type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full rounded-md border p-2" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <input required name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="w-full rounded-md border p-2" />
            <select name="projectType" value={form.projectType} onChange={handleChange} className="w-full rounded-md border p-2">
              <option value="">Project Type</option>
              <option>Web App</option>
              <option>Mobile App</option>
              <option>Automation</option>
              <option>Hardware/IT Support</option>
            </select>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <select name="budget" value={form.budget} onChange={handleChange} className="w-full rounded-md border p-2">
              <option value="">Budget Range</option>
              <option>GH₵2k–5k</option>
              <option>GH₵5k–15k</option>
              <option>GH₵15k+</option>
            </select>
            <select name="timeline" value={form.timeline} onChange={handleChange} className="w-full rounded-md border p-2">
              <option value="">Timeline</option>
              <option>1–2 weeks</option>
              <option>3–4 weeks</option>
              <option>5+ weeks</option>
            </select>
          </div>
          <textarea name="details" value={form.details} onChange={handleChange} placeholder="Project Details" className="w-full rounded-md border p-2 h-28" />
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="Email" checked={form.contactMethods.includes('Email')} onChange={handleCheckbox} /> Email</label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="WhatsApp" checked={form.contactMethods.includes('WhatsApp')} onChange={handleCheckbox} /> WhatsApp</label>
          </div>
          <button disabled={submitting} className="btn btn-primary">{submitting ? 'Submitting…' : 'Submit'}</button>
        </form>
      </div>
    </div>
  )
}
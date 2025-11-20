import { useEffect, useState } from 'react'

function authHeader() {
  const t = localStorage.getItem('boldtech_token')
  return t ? { Authorization: `Bearer ${t}` } : {}
}

export default function Projects() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState({ title: '', category: '', description: '', technologies: '' })
  const [message, setMessage] = useState(null)

  async function load() {
    const res = await fetch('http://localhost:5000/api/projects')
    const data = await res.json()
    setItems(data)
  }

  useEffect(() => { load() }, [])

  function handleChange(e) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  async function addProject(e) {
    e.preventDefault()
    setMessage(null)
    try {
      const payload = {
        title: form.title,
        category: form.category || 'Web Apps',
        description: form.description,
        technologies: form.technologies.split(',').map(s=>s.trim()).filter(Boolean),
      }
      const res = await fetch('http://localhost:5000/api/projects', {
        method: 'POST', headers: { 'Content-Type': 'application/json', ...authHeader() }, body: JSON.stringify(payload)
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Add failed')
      setMessage({ type: 'success', text: 'Project added' })
      setForm({ title: '', category: '', description: '', technologies: '' })
      load()
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
    }
  }

  async function remove(id) {
    const res = await fetch(`http://localhost:5000/api/projects/${id}`, { method: 'DELETE', headers: authHeader() })
    if (res.ok) load()
  }

  return (
    <div>
      <h1 className="section-title">Projects</h1>
      <form onSubmit={addProject} className="grid sm:grid-cols-2 gap-4 mt-4">
        {message && (
          <div className={`col-span-2 rounded-md p-3 ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>{message.text}</div>
        )}
        <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className="w-full rounded-md border p-2" />
        <input name="category" value={form.category} onChange={handleChange} placeholder="Category (Web Apps/Mobile Apps/Automation/Hardware)" className="w-full rounded-md border p-2" />
        <input name="technologies" value={form.technologies} onChange={handleChange} placeholder="Technologies (comma separated)" className="w-full rounded-md border p-2 sm:col-span-2" />
        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" className="w-full rounded-md border p-2 sm:col-span-2 h-24" />
        <button className="btn btn-primary sm:col-span-2">Add New Project</button>
      </form>

      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((p) => (
          <div key={p._id} className="rounded-lg border p-4">
            <h3 className="font-heading font-semibold">{p.title}</h3>
            <p className="text-xs text-gray-500">{p.category}</p>
            <p className="text-gray-700 mt-2 text-sm">{p.description}</p>
            <p className="text-xs text-gray-500 mt-1">Tech: {(p.technologies||[]).join(', ')}</p>
            <div className="mt-3 flex gap-3">
              <button onClick={() => remove(p._id)} className="btn btn-outline">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
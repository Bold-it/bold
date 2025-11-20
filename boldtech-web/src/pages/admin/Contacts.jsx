import { useEffect, useState } from 'react'

function authHeader() {
  const t = localStorage.getItem('boldtech_token')
  return t ? { Authorization: `Bearer ${t}` } : {}
}

export default function Contacts() {
  const [items, setItems] = useState([])

  async function load() {
    const res = await fetch('http://localhost:5000/api/admin/contacts', { headers: authHeader() })
    const data = await res.json()
    setItems(data)
  }

  useEffect(() => { load() }, [])

  async function toggleRead(id) {
    await fetch(`http://localhost:5000/api/admin/contacts/${id}/toggle`, { method: 'PATCH', headers: authHeader() })
    load()
  }

  async function remove(id) {
    await fetch(`http://localhost:5000/api/admin/contacts/${id}`, { method: 'DELETE', headers: authHeader() })
    load()
  }

  return (
    <div>
      <h1 className="section-title">Contacts</h1>
      <div className="mt-6 grid gap-4">
        {items.map((c) => (
          <div key={c._id} className="rounded-lg border p-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-heading font-semibold">{c.name} <span className="text-xs text-gray-500">{c.email}</span></h3>
                <p className="text-sm text-gray-700">{c.message}</p>
                <p className="text-xs text-gray-500 mt-1">Phone: {c.phone || '—'} | WhatsApp: {c.whatsapp || '—'}</p>
                <p className="text-xs text-gray-500">Project Type: {c.projectType || '—'} | Budget: {c.budgetRange || '—'}</p>
              </div>
              <div className="text-xs text-gray-500">{new Date(c.createdAt).toLocaleString()}</div>
            </div>
            <div className="mt-3 flex gap-3">
              <button onClick={() => toggleRead(c._id)} className="btn btn-outline">Mark {c.read ? 'Unread' : 'Read'}</button>
              <button onClick={() => remove(c._id)} className="btn btn-outline">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
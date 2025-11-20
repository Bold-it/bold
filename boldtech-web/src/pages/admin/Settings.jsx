import { useEffect, useState } from 'react'

function authHeader() {
  const t = localStorage.getItem('boldtech_token')
  return t ? { Authorization: `Bearer ${t}`, 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json' }
}

export default function Settings() {
  const [settings, setSettings] = useState({ siteTitle: 'BoldTech', tagline: 'Engineering bold ideas', homepage: { heroText: '' } })
  const [message, setMessage] = useState(null)

  async function load() {
    const res = await fetch('http://localhost:5000/api/settings')
    const data = await res.json()
    if (data) setSettings({ siteTitle: data.siteTitle || 'BoldTech', tagline: data.tagline || '', homepage: data.homepage || { heroText: '' } })
  }

  useEffect(() => { load() }, [])

  function handleChange(e) {
    const { name, value } = e.target
    if (name === 'siteTitle' || name === 'tagline') {
      setSettings((s) => ({ ...s, [name]: value }))
    } else if (name === 'heroText') {
      setSettings((s) => ({ ...s, homepage: { ...s.homepage, heroText: value } }))
    }
  }

  async function save(e) {
    e.preventDefault()
    setMessage(null)
    try {
      const res = await fetch('http://localhost:5000/api/settings', {
        method: 'PUT', headers: authHeader(), body: JSON.stringify(settings)
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Save failed')
      setMessage({ type: 'success', text: 'Settings saved' })
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
    }
  }

  return (
    <div>
      <h1 className="section-title">Site Settings</h1>
      <form onSubmit={save} className="mt-4 grid gap-4 max-w-2xl">
        {message && (
          <div className={`rounded-md p-3 ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>{message.text}</div>
        )}
        <input name="siteTitle" value={settings.siteTitle||''} onChange={handleChange} placeholder="Site Title" className="rounded-md border p-2" />
        <input name="tagline" value={settings.tagline||''} onChange={handleChange} placeholder="Tagline" className="rounded-md border p-2" />
        <textarea name="heroText" value={settings.homepage?.heroText||''} onChange={handleChange} placeholder="Homepage Hero Text" className="rounded-md border p-2 h-24" />
        <button className="btn btn-primary w-fit">Save</button>
      </form>
    </div>
  )
}
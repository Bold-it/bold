import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('admin@boldtech.local')
  const [password, setPassword] = useState('admin1234')
  const [message, setMessage] = useState(null)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage(null)
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Login failed')
      localStorage.setItem('boldtech_token', data.token)
      setMessage({ type: 'success', text: 'Logged in. Redirecting…' })
      navigate('/admin/projects')
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <h1 className="section-title">Admin Login</h1>
      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        {message && (
          <div className={`rounded-md p-3 ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>{message.text}</div>
        )}
        <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" className="w-full rounded-md border p-2" />
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" className="w-full rounded-md border p-2" />
        <button className="btn btn-primary">Login</button>
      </form>
    </div>
  )
}
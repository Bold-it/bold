const initial = [
  { title: 'AquaDrop Now', category: 'Web Apps', tech: 'React, Node' },
  { title: 'Bold Market', category: 'Web Apps', tech: 'React, MySQL' },
  { title: 'University Timetable Generator', category: 'Automation', tech: 'Python' },
  { title: 'School Management System', category: 'Web Apps', tech: 'Laravel, MySQL' },
  { title: 'Student Dues Management', category: 'Automation', tech: 'Node, MySQL' },
  { title: 'Data Bundle Auto-Delivery Portal', category: 'Automation', tech: 'Node, APIs' },
]

const filters = ['All', 'Web Apps', 'Mobile Apps', 'Automation', 'Hardware']

import { useState } from 'react'

export default function Portfolio() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? initial : initial.filter((p) => p.category === active)
  return (
    <div className="section">
      <div className="container">
        <h1 className="section-title">Portfolio</h1>
        <div className="mt-4 flex flex-wrap gap-3">
          {filters.map((f) => (
            <button key={f} onClick={() => setActive(f)} className={`btn ${active === f ? 'btn-primary' : 'btn-outline'}`}>{f}</button>
          ))}
        </div>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <div key={p.title} className="rounded-lg border border-gray-100 p-4">
              <div className="aspect-video rounded-md bg-gray-100 mb-3" />
              <div className="flex items-center justify-between">
                <h3 className="font-heading font-semibold">{p.title}</h3>
                <span className="text-xs px-2 py-1 rounded-full bg-gray-100">{p.category}</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">Technologies: {p.tech}</p>
              <button className="btn btn-outline mt-3">View Details</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
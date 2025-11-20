const sections = [
  {
    title: 'Software Solutions',
    items: [
      { name: 'Web Development', tech: 'React, Node, Laravel', timeline: '2–4 weeks' },
      { name: 'Mobile App Development', tech: 'React Native', timeline: '3–6 weeks' },
      { name: 'Cloud Solutions', tech: 'Azure, AWS', timeline: '2–4 weeks' },
      { name: 'API Integrations', tech: 'REST/GraphQL', timeline: '1–2 weeks' },
      { name: 'Business Automation', tech: 'Workflow, scripts', timeline: '1–3 weeks' },
    ],
  },
  {
    title: 'Hardware & IT Support',
    items: [
      { name: 'Computer Repairs & Maintenance', tech: 'Diagnostics, parts', timeline: '1–3 days' },
      { name: 'Network Setup & Configuration', tech: 'LAN/Wi‑Fi', timeline: '1–3 days' },
      { name: 'Business IT Support', tech: 'Helpdesk', timeline: 'Ongoing' },
    ],
  },
  {
    title: 'Data & Infrastructure',
    items: [
      { name: 'Database Design & Management', tech: 'MySQL', timeline: '1–3 weeks' },
      { name: 'Tech Consultancy', tech: 'Advisory', timeline: 'As needed' },
    ],
  },
]

export default function Services() {
  return (
    <div className="section">
      <div className="container">
        <h1 className="section-title">Services</h1>
        <p className="section-subtitle">Solutions organized in three categories</p>
        <div className="mt-8 grid gap-8">
          {sections.map((sec) => (
            <section key={sec.title}>
              <h2 className="font-heading text-xl font-semibold">{sec.title}</h2>
              <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sec.items.map((item) => (
                  <div key={item.name} className="rounded-lg border border-gray-100 p-6">
                    <h3 className="font-heading font-semibold">{item.name}</h3>
                    <p className="text-gray-600 mt-1 text-sm">Technologies: {item.tech}</p>
                    <p className="text-gray-600 text-sm">Timeline: {item.timeline}</p>
                    <button className="btn btn-outline mt-3">Request Quote</button>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
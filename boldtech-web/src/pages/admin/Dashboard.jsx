export default function Dashboard() {
  return (
    <div>
      <h1 className="section-title">Dashboard</h1>
      <p className="section-subtitle">Quick stats and recent submissions</p>
      <div className="mt-6 grid sm:grid-cols-3 gap-6">
        <div className="rounded-lg border p-4">Total Projects</div>
        <div className="rounded-lg border p-4">Total Inquiries</div>
        <div className="rounded-lg border p-4">Blog Posts (future)</div>
      </div>
    </div>
  )
}
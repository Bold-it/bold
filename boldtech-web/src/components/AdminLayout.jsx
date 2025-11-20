import { Link, NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'

export default function AdminLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  useEffect(() => {
    const token = localStorage.getItem('boldtech_token')
    if (!token) navigate('/admin/login')
  }, [location.pathname, navigate])

  const nav = ({ isActive }) => isActive ? 'text-primary font-semibold' : 'text-gray-700 hover:text-primary'
  return (
    <div className="min-h-full grid grid-cols-12">
      <aside className="col-span-3 lg:col-span-2 border-r border-gray-100 p-4">
        <Link to="/" className="font-heading text-xl font-bold block mb-6">BoldTech Admin</Link>
        <nav className="grid gap-3">
          <NavLink to="/admin" end className={nav}>Dashboard</NavLink>
          <NavLink to="/admin/projects" className={nav}>Projects</NavLink>
          <NavLink to="/admin/contacts" className={nav}>Contacts</NavLink>
          <NavLink to="/admin/settings" className={nav}>Settings</NavLink>
        </nav>
      </aside>
      <section className="col-span-9 lg:col-span-10 p-6">
        <Outlet />
      </section>
    </div>
  )
}
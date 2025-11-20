import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  const navClass = ({ isActive }) => isActive ? 'text-primary font-semibold border-b-2 border-primary pb-1' : 'text-gray-700 hover:text-primary transition-colors'
  return (
    <header className="border-b border-gray-100 bg-white shadow-sm sticky top-0 z-50">
      <div className="container flex h-20 items-center justify-between">
        <Link to="/" className="font-heading text-2xl font-bold gradient-text">
          BoldTech
        </Link>
        <nav className="flex items-center gap-8">
          <NavLink to="/" className={navClass}>Home</NavLink>
          <NavLink to="/about" className={navClass}>About</NavLink>
          <NavLink to="/services" className={navClass}>Services</NavLink>
          <NavLink to="/portfolio" className={navClass}>Portfolio</NavLink>
          <NavLink to="/pricing" className={navClass}>Pricing</NavLink>
          <NavLink to="/contact" className="btn btn-primary">Contact</NavLink>
        </nav>
      </div>
    </header>
  )
}
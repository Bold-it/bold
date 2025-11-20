export default function Footer() {
  return (
    <footer className="border-t border-gray-100">
      <div className="container py-8 text-sm text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} BoldTech — Accra & Ho</p>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-primary">Facebook</a>
          <a href="#" className="hover:text-primary">Twitter</a>
          <a href="#" className="hover:text-primary">LinkedIn</a>
        </div>
      </div>
    </footer>
  )
}
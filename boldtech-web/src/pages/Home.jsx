import { Link } from 'react-router-dom'
import Testimonials from '../components/Testimonials'

const services = [
  {
    title: 'Software Development',
    desc: 'Web, mobile, and APIs tailored to your business.',
    icon: '💻',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Hardware & IT Support',
    desc: 'Repairs, maintenance, and network configuration.',
    icon: '🔧',
    color: 'from-orange-500 to-red-500'
  },
  {
    title: 'Business Automation',
    desc: 'Automate workflows to save time and reduce errors.',
    icon: '⚡',
    color: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Database & Cloud',
    desc: 'Design, management, and secure cloud deployments.',
    icon: '☁️',
    color: 'from-green-500 to-emerald-500'
  },
]

const projects = [
  { title: 'AquaDrop Now', category: 'Web Apps', color: 'bg-blue-100' },
  { title: 'Bold Market', category: 'Web Apps', color: 'bg-purple-100' },
  { title: 'School Management System', category: 'Automation', color: 'bg-green-100' },
  { title: 'Timetable Generator', category: 'Automation', color: 'bg-orange-100' },
]

const benefits = [
  { title: 'Fast Delivery', icon: '⚡' },
  { title: 'Expert Support', icon: '🎯' },
  { title: 'Affordable & Transparent', icon: '💰' },
  { title: 'Local Expertise', icon: '🇬🇭' },
  { title: 'Scalable Solutions', icon: '📈' },
  { title: 'Reliable & Secure', icon: '🔒' },
]

export default function Home() {
  return (
    <div>
      {/* Hero - Premium Gradient Background */}
      <section className="relative section bg-gradient-hero overflow-hidden">
        {/* Floating Background Elements */}
        <div className="absolute inset-0 overflow-hidden opacity-20">
          <div className="absolute -top-10 -left-10 w-72 h-72 bg-white rounded-full blur-3xl animate-float"></div>
          <div className="absolute top-1/2 -right-10 w-96 h-96 bg-white rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="container relative grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Ghana's Trusted Tech Partner for Custom Digital Solutions
            </h1>
            <p className="text-blue-100 mt-4 text-lg sm:text-xl">
              Serving businesses across Accra, Ho, and beyond
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contact" className="btn btn-accent animate-scale-in text-lg">
                Start Your Project
              </Link>
              <Link to="/portfolio" className="btn bg-white text-primary hover:bg-gray-50 animate-scale-in text-lg" style={{ animationDelay: '0.1s' }}>
                View Our Work
              </Link>
              <a href="https://wa.me/233240819270" target="_blank" rel="noreferrer" className="btn bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm border-2 border-white/40 animate-scale-in text-lg" style={{ animationDelay: '0.2s' }}>
                💬 WhatsApp Us
              </a>
            </div>
          </div>
          <div className="hidden md:block animate-slide-up">
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-sm border border-white/20 shadow-2xl p-8">
                <div className="text-6xl text-white text-center pt-20">🚀</div>
                <p className="text-white text-center mt-6 text-xl font-semibold">Powering Digital Innovation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats - Enhanced with Animation */}
      <section className="section bg-white">
        <div className="container grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {[
            { stat: '50+', label: 'Projects Delivered', icon: '✅' },
            { stat: '98%', label: 'Client Satisfaction', icon: '⭐' },
            { stat: '1–4 Weeks', label: 'Avg. Delivery Time', icon: '⚡' }
          ].map((item, idx) => (
            <div key={item.label} className="card-gradient p-8 animate-scale-in" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="text-4xl mb-3">{item.icon}</div>
              <p className="font-heading text-3xl sm:text-4xl font-bold text-primary">{item.stat}</p>
              <p className="text-gray-700 mt-2 font-medium">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What We Do - Vibrant Service Cards */}
      <section className="section bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container">
          <h2 className="section-title text-center">What We Do</h2>
          <p className="section-subtitle text-center mx-auto">Four core capabilities to power your growth</p>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, idx) => (
              <div key={s.title} className="card p-6 group animate-slide-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className={`text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300`}>
                  {s.icon}
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2 bg-gradient-3 bg-clip-text text-transparent">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section bg-white">
        <div className="container">
          <h2 className="section-title text-center">Featured Projects</h2>
          <p className="section-subtitle text-center mx-auto">A selection of our recent work</p>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((p, idx) => (
              <div key={p.title} className="card overflow-hidden animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className={`aspect-video ${p.color} flex items-center justify-center text-4xl`}>
                  🎨
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-semibold text-lg">{p.title}</h3>
                  <span className="inline-block mt-2 text-xs px-3 py-1 rounded-full bg-gradient-3 text-white">{p.category}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/portfolio" className="btn btn-primary">View All Projects</Link>
          </div>
        </div>
      </section>

      {/* Why Choose BoldTech */}
      <section className="section bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="container">
          <h2 className="section-title text-center">Why Choose BoldTech</h2>
          <p className="section-subtitle text-center mx-auto">Six reasons why leading businesses trust us</p>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, idx) => (
              <div key={b.title} className="card p-6 text-center group animate-scale-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="text-4xl mb-3 transform group-hover:scale-125 transition-transform duration-300">{b.icon}</div>
                <p className="font-heading font-semibold text-lg">{b.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials - Social Proof */}
      <section className="section bg-white">
        <div className="container">
          <h2 className="section-title text-center">What Our Clients Say</h2>
          <p className="section-subtitle text-center mx-auto mb-12">
            Don't just take our word for it—hear from businesses we've helped grow
          </p>
          <Testimonials limit={3} />
          <div className="mt-10 text-center">
            <p className="text-gray-600 mb-4">Join 50+ satisfied clients across Ghana</p>
            <Link to="/contact" className="btn btn-primary">Start Your Project</Link>
          </div>
        </div>
      </section>

      {/* Final CTA - Eye-catching */}
      <section className="section bg-gradient-hero">
        <div className="container text-center">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-blue-100 text-lg sm:text-xl mb-8 max-w-2xl mx-auto">
            Join 50+ successful businesses that have scaled with our technology solutions
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link to="/contact" className="btn btn-accent text-lg">Schedule Free Consultation</Link>
            <a href="https://wa.me/233240819270" target="_blank" rel="noreferrer" className="btn bg-white text-primary hover:bg-gray-50 text-lg">
              💬 WhatsApp Now
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
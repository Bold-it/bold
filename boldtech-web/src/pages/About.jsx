export default function About() {
  return (
    <div className="section">
      <div className="container">
        <h1 className="section-title">About BoldTech</h1>
        <p className="section-subtitle">Who we are, our mission, and our values</p>
        <div className="mt-6 grid gap-6">
          <section>
            <h2 className="font-heading font-semibold">Who We Are</h2>
            <p className="text-gray-700 mt-2">BoldTech is a Ghana-based technology partner serving businesses across Accra and Ho. We build reliable, scalable solutions spanning software and IT support.</p>
          </section>
          <section>
            <h2 className="font-heading font-semibold">Mission & Vision</h2>
            <p className="text-gray-700 mt-2">Our mission is to accelerate business growth through dependable technology. Our vision is a future where every Ghanaian business is digitally empowered.</p>
          </section>
          <section>
            <h2 className="font-heading font-semibold">What Makes Us Different</h2>
            <ul className="mt-2 grid sm:grid-cols-2 gap-2 text-gray-700 list-disc pl-6">
              <li>Fast delivery without compromising quality</li>
              <li>Local expertise and responsive support</li>
              <li>Transparent pricing and communication</li>
              <li>Security and scalability by design</li>
            </ul>
          </section>
          <section>
            <h2 className="font-heading font-semibold">Our Expertise</h2>
            <p className="text-gray-700 mt-2">Web and mobile development, cloud, APIs, automation, repairs, and IT support.</p>
          </section>
          <section>
            <h2 className="font-heading font-semibold">Core Values</h2>
            <ul className="mt-2 grid sm:grid-cols-2 gap-2 text-gray-700 list-disc pl-6">
              <li>Integrity</li>
              <li>Customer Success</li>
              <li>Innovation</li>
              <li>Reliability</li>
            </ul>
          </section>
          <section>
            <h2 className="font-heading font-semibold">Team & Locations</h2>
            <p className="text-gray-700 mt-2">Small team (2–4 members). Offices in Accra & Ho. Working hours: Mon–Fri, 9am–5pm.</p>
          </section>
        </div>
      </div>
    </div>
  )
}
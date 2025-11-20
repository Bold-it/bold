const testimonials = [
    {
        name: 'Kwame Mensah',
        company: 'AquaDrop Ghana',
        position: 'CEO',
        rating: 5,
        text: 'BoldTech transformed our water delivery business with their custom web app. Orders increased by 300% in the first month. Their team is professional, fast, and truly understands business needs.',
        image: '👨🏿‍💼',
    },
    {
        name: 'Ama Darko',
        company: 'St. Mary\'s School',
        position: 'Administrator',
        rating: 5,
        text: 'The school management system they built saves us over 40 hours per week. Parents love the transparency, and our staff can now focus on teaching instead of paperwork.',
        image: '👩🏿‍💼',
    },
    {
        name: 'Yaw Boateng',
        company: 'Bold Market',
        position: 'Founder',
        rating: 5,
        text: 'I approached BoldTech with just an idea. They delivered a fully functional e-commerce platform in 3 weeks. The quality and attention to detail exceeded my expectations.',
        image: '👨🏿',
    },
    {
        name: 'Efua Asante',
        company: 'University of Ho',
        position: 'IT Manager',
        rating: 5,
        text: 'Their timetable generator solved a problem we struggled with for years. What used to take 2 weeks now happens in minutes. Outstanding work!',
        image: '👩🏿',
    },
    {
        name: 'Kofi Agyeman',
        company: 'DataHub Ghana',
        position: 'Operations Manager',
        rating: 5,
        text: 'The auto-delivery system for data bundles is a game-changer. BoldTech\'s technical expertise and customer support are unmatched in Ghana.',
        image: '👨🏿‍💻',
    },
    {
        name: 'Abena Osei',
        company: 'Retail Solutions Ltd',
        position: 'Director',
        rating: 5,
        text: 'Professional, affordable, and reliable. BoldTech didn\'t just build our website—they became our technology partner. Highly recommended!',
        image: '👩🏿‍💼',
    },
]

export default function Testimonials({ limit }) {
    const displayTestimonials = limit ? testimonials.slice(0, limit) : testimonials

    return (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayTestimonials.map((testimonial, idx) => (
                <div
                    key={idx}
                    className="card p-6 animate-scale-in"
                    style={{ animationDelay: `${idx * 0.1}s` }}
                >
                    {/* Stars */}
                    <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                            <span key={i} className="text-yellow-400 text-lg">★</span>
                        ))}
                    </div>

                    {/* Testimonial Text */}
                    <p className="text-gray-700 mb-6 leading-relaxed">"{testimonial.text}"</p>

                    {/* Author */}
                    <div className="flex items-center gap-3 pt-4 border-t">
                        <div className="text-4xl">{testimonial.image}</div>
                        <div>
                            <p className="font-semibold">{testimonial.name}</p>
                            <p className="text-sm text-gray-600">{testimonial.position}</p>
                            <p className="text-xs text-gray-500">{testimonial.company}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

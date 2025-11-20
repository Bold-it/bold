const pricingTiers = [
    {
        name: 'Starter',
        price: 'GH₵3k – 8k',
        description: 'Perfect for small businesses and startups',
        features: [
            '5-page professional website',
            'Mobile responsive design',
            'Contact form integration',
            'Google Maps integration',
            '1 year domain & hosting',
            'Basic SEO optimization',
            '1 month support',
        ],
        timeline: '1–2 weeks',
        popular: false,
    },
    {
        name: 'Growth',
        price: 'GH₵10k – 25k',
        description: 'For growing businesses that need more',
        features: [
            'Custom web application',
            'Admin panel dashboard',
            'Database integration',
            'Payment gateway (Paystack/Flutterwave)',
            'Advanced SEO & analytics',
            '3 months support',
            'Staff training included',
            'Email automation',
        ],
        timeline: '3–4 weeks',
        popular: true,
    },
    {
        name: 'Enterprise',
        price: 'GH₵30k+',
        description: 'Complete digital transformation',
        features: [
            'Web & mobile applications',
            'Full automation system',
            'Custom integrations & APIs',
            'Cloud infrastructure setup',
            'Priority support & maintenance',
            '6 months ongoing support',
            'Dedicated project manager',
            'Security & compliance included',
        ],
        timeline: '1–3 months',
        popular: false,
    },
]

export default function Pricing() {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="section bg-gradient-hero text-white">
                <div className="container text-center">
                    <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
                        Transparent Pricing
                    </h1>
                    <p className="text-blue-100 text-lg sm:text-xl max-w-3xl mx-auto">
                        Choose the package that fits your business needs. All packages include quality work, transparent communication, and ongoing support.
                    </p>
                </div>
            </section>

            {/* Pricing Cards */}
            <section className="section bg-gradient-to-br from-gray-50 to-blue-50">
                <div className="container">
                    <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {pricingTiers.map((tier, idx) => (
                            <div
                                key={tier.name}
                                className={`card p-8 relative animate-scale-in ${tier.popular ? 'ring-4 ring-primary shadow-2xl scale-105' : ''
                                    }`}
                                style={{ animationDelay: `${idx * 0.1}s` }}
                            >
                                {tier.popular && (
                                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                                        <span className="bg-gradient-3 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                                            Most Popular
                                        </span>
                                    </div>
                                )}

                                <div className="text-center mb-6">
                                    <h3 className="font-heading text-2xl font-bold mb-2">{tier.name}</h3>
                                    <p className="text-gray-600 text-sm mb-4">{tier.description}</p>
                                    <div className="text-4xl font-bold gradient-text mb-1">{tier.price}</div>
                                    <p className="text-sm text-gray-500">Delivery: {tier.timeline}</p>
                                </div>

                                <ul className="space-y-3 mb-8">
                                    {tier.features.map((feature) => (
                                        <li key={feature} className="flex items-start gap-2">
                                            <span className="text-green-500 text-xl flex-shrink-0">✓</span>
                                            <span className="text-gray-700">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <a
                                    href="/contact"
                                    className={`btn w-full ${tier.popular ? 'btn-primary' : 'btn-outline'
                                        }`}
                                >
                                    Request Quote
                                </a>
                            </div>
                        ))}
                    </div>

                    {/* Payment Options */}
                    <div className="mt-16 max-w-3xl mx-auto">
                        <h3 className="font-heading text-2xl font-bold text-center mb-6 gradient-text">
                            Flexible Payment Options
                        </h3>
                        <div className="grid sm:grid-cols-3 gap-4">
                            <div className="card p-6 text-center">
                                <div className="text-3xl mb-2">💰</div>
                                <p className="font-semibold mb-1">Full Payment</p>
                                <p className="text-sm text-gray-600">5% discount when paid upfront</p>
                            </div>
                            <div className="card p-6 text-center">
                                <div className="text-3xl mb-2">📊</div>
                                <p className="font-semibold mb-1">50/50 Split</p>
                                <p className="text-sm text-gray-600">50% upfront, 50% on delivery</p>
                            </div>
                            <div className="card p-6 text-center">
                                <div className="text-3xl mb-2">📅</div>
                                <p className="font-semibold mb-1">Installments</p>
                                <p className="text-sm text-gray-600">Monthly payment plans available</p>
                            </div>
                        </div>
                    </div>

                    {/* Custom Projects */}
                    <div className="mt-16 card-gradient p-12 text-center">
                        <h3 className="font-heading text-3xl font-bold mb-4">Need Something Custom?</h3>
                        <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                            Every business is unique. If our packages don't fit your needs, we'll create a custom solution tailored specifically for you.
                        </p>
                        <a href="/contact" className="btn btn-primary">
                            Get Custom Quote
                        </a>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="section bg-white">
                <div className="container max-w-3xl">
                    <h2 className="section-title text-center mb-12">Pricing FAQs</h2>
                    <div className="space-y-4">
                        {[
                            {
                                q: 'What is included in the price?',
                                a: 'All prices include development, testing, deployment, training, and the specified support period. Hosting and domain costs are separate.',
                            },
                            {
                                q: 'Do you offer refunds?',
                                a: 'We offer a satisfaction guarantee. If you\'re not happy with our work in the first 7 days, we\'ll refund your deposit.',
                            },
                            {
                                q: 'Can I upgrade later?',
                                a: 'Absolutely! You can start with a smaller package and upgrade as your business grows. We\'ll credit any work already done.',
                            },
                            {
                                q: 'What about maintenance?',
                                a: 'After your included support period, we offer monthly maintenance plans starting from GH₵300/month for ongoing updates and support.',
                            },
                        ].map((faq, idx) => (
                            <div key={idx} className="card p-6 animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                                <h4 className="font-heading font-semibold text-lg mb-2">{faq.q}</h4>
                                <p className="text-gray-600">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}

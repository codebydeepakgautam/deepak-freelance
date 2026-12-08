
import React from 'react'

function Pricing() {
  const plans = [
    {
      name: 'Starter',
      price: '2,999',
      description: 'Perfect for personal websites.',
      features: [
        '1 Page Website',
        'Responsive Design',
        'Modern UI Design',
        'Contact Section',
        'Basic SEO'
      ]
    },
    {
      name: 'Professional',
      price: '5,999',
      description: 'Perfect for small businesses.',
      popular: true,
      features: [
        'Up to 5 Pages',
        'React.js Development',
        'Responsive Design',
        'API Integration',
        'Contact Form',
        'SEO Friendly'
      ]
    },
    {
      name: 'Premium',
      price: '9,999',
      description: 'For advanced business websites.',
      features: [
        'Up to 8 Pages',
        'Advanced UI Design',
        'React.js Development',
        'API Integration',
        'Admin Dashboard',
        'Deployment Support'
      ]
    }
  ]

  return (
    <section id="pricing" className="pricing-section py-5">
      <div className="container py-5">

        <div className="text-center mb-5">
          <span className="badge bg-light text-primary mb-3">
            MY PRICING
          </span>

          <h2 className="display-5 fw-bold text-white">
            Choose Your Package
          </h2>

          <p className="text-white-50">
            Affordable solutions for your business.
          </p>
        </div>

        <div className="row g-4 justify-content-center">
          {plans.map((plan, index) => (
            <div className="col-lg-4 col-md-6" key={index}>
              <div className={`pricing-card p-4 rounded-4 h-100 ${
                plan.popular ? 'popular-plan' : ''
              }`}>

                {plan.popular && (
                  <span className="badge bg-primary mb-3">
                    MOST POPULAR
                  </span>
                )}

                <h3 className="fw-bold">{plan.name}</h3>

                <p className="text-secondary">
                  {plan.description}
                </p>

                <h2 className="display-5 fw-bold my-4">
                  ₹{plan.price}
                  <small className="fs-6 text-secondary"> / starting</small>
                </h2>

                <hr />

                {plan.features.map((feature, i) => (
                  <p key={i} className="mb-3">
                    <span className="text-success me-2">✓</span>
                    {feature}
                  </p>
                ))}

                <a
                  href="#contact"
                  className="btn btn-primary w-100 rounded-pill mt-3"
                >
                  Get Started ↗
                </a>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Pricing

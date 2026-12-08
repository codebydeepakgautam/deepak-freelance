
import React from 'react'

function Services() {
  const services = [
    {
      number: '01',
      icon: '💻',
      title: 'Website Development',
      description: 'Modern, professional and responsive business websites.'
    },
    {
      number: '02',
      icon: '⚛️',
      title: 'React.js Development',
      description: 'Interactive and reusable React.js web applications.'
    },
    {
      number: '03',
      icon: '🎨',
      title: 'Frontend Development',
      description: 'Beautiful UI designs using HTML, CSS, JavaScript and Bootstrap.'
    },
    {
      number: '04',
      icon: '🛒',
      title: 'Shopify Development',
      description: 'E-commerce storefront setup and theme customization.'
    },
    {
      number: '05',
      icon: '🌐',
      title: 'WordPress Development',
      description: 'Professional WordPress websites and Elementor customization.'
    },
    {
      number: '06',
      icon: '🔗',
      title: 'API Integration',
      description: 'REST API integration using Axios and JavaScript.'
    }
  ]

  return (
    <section id="services" className="services-section py-5">
      <div className="container py-5">

        <div className="text-center mb-5">
          <span className="badge bg-light text-primary mb-3">
            MY SERVICES
          </span>

          <h2 className="display-5 fw-bold text-white">
            What I Can Do For You
          </h2>

          <p className="text-white-50 mt-3">
            Professional digital solutions for your business.
          </p>
        </div>

        <div className="row g-4">
          {services.map((service) => (
            <div className="col-md-6 col-lg-4" key={service.number}>
              <div className="service-card h-100 p-4 rounded-4">
                <div className="d-flex justify-content-between mb-4">
                  <span className="service-icon">{service.icon}</span>
                  <span className="text-primary fw-bold">
                    {service.number}
                  </span>
                </div>

                <h4 className="fw-bold mb-3">{service.title}</h4>

                <p className="text-secondary mb-4">
                  {service.description}
                </p>

                <a href="#contact" className="service-link">
                  Discuss Project ↗
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Services

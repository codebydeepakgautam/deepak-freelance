
import React from 'react'

function Projects() {
  const projects = [
    {
      number: '01',
      title: 'Desi Zaika',
      category: 'Food Ordering Website',
      description: 'A modern food ordering platform with cart, authentication, Razorpay test payments and delivery tracking.',
      tech: 'React.js • Node.js • MongoDB • Tailwind CSS',
      link: 'https://desi-zaika-65h1.vercel.app/'
    },
    {
      number: '02',
      title: 'Personal Portfolio',
      category: 'Developer Portfolio',
      description: 'A responsive personal portfolio showcasing developer skills, projects and professional profile.',
      tech: 'React.js • JavaScript • CSS • Bootstrap',
      link: 'https://github.com/codebydeepakgautam/my-portfolio'
    },
    {
      number: '03',
      title: 'Culture Boat',
      category: 'Shopify E-commerce',
      description: 'A fashion e-commerce storefront with customized Shopify theme and Build Your Own Box experience.',
      tech: 'Shopify • Liquid • CSS • JavaScript',
      link: 'https://culture-boat-ismahk1n.myshopify.com/'
    }
  ]

  return (
    <section id="projects" className="projects-section py-5">
      <div className="container py-5">

        <div className="text-center mb-5">
          <span className="badge bg-light text-primary mb-3">
            MY PORTFOLIO
          </span>

          <h2 className="display-5 fw-bold text-white">
            Featured Projects
          </h2>

          <p className="text-white-50">
            Some of my recent development work.
          </p>
        </div>

        <div className="row g-4">
          {projects.map((project) => (
            <div className="col-lg-4 col-md-6" key={project.number}>
              <div className="project-card h-100 p-4 rounded-4">

                <div className="d-flex justify-content-between mb-4">
                  <span className="project-number">
                    {project.number}
                  </span>
                  <span>↗</span>
                </div>

                <span className="text-primary fw-semibold small">
                  {project.category}
                </span>

                <h3 className="fw-bold mt-2">
                  {project.title}
                </h3>

                <p className="text-secondary mt-3">
                  {project.description}
                </p>

                <p className="small text-secondary">
                  {project.tech}
                </p>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-primary rounded-pill mt-3"
                >
                  View Project ↗
                </a>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Projects

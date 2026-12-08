
import React from 'react'

function About() {
  return (
    <section id="about" className="py-5 bg-white text-dark">
      <div className="container py-5">
        <div className="row align-items-center g-5">

          <div className="col-lg-5">
            <span className="badge bg-primary mb-3">ABOUT ME</span>
            <h2 className="display-5 fw-bold">
              Building Digital
              <span className="text-primary"> Experiences</span>
            </h2>
            <p className="text-secondary mt-4">
              I am Deepak Gautam, a passionate React.js Developer
              and Freelance Web Developer. I specialize in creating
              modern, responsive and user-friendly websites.
            </p>
            <p className="text-secondary">
              I enjoy turning creative ideas into functional digital
              experiences using modern frontend technologies.
            </p>

            <a href="#contact" className="btn btn-primary rounded-pill px-4 mt-3">
              Let's Work Together ↗
            </a>
          </div>

          <div className="col-lg-7">
            <div className="row g-3">
              {[
                ['React.js', 'Frontend Development'],
                ['JavaScript', 'Interactive Websites'],
                ['Bootstrap', 'Responsive Design'],
                ['REST API', 'API Integration'],
                ['Shopify', 'E-commerce Websites'],
                ['WordPress', 'Website Development']
              ].map((item, index) => (
                <div className="col-md-6" key={index}>
                  <div className="p-4 border rounded-4 h-100 shadow-sm">
                    <h5 className="fw-bold">{item[0]}</h5>
                    <p className="text-secondary mb-0">{item[1]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About

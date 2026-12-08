
import React from 'react'

function Hero() {
  return (
    <section id="home" className="hero-section py-5">
      <div className="container py-lg-5">
        <div className="row align-items-center g-5">

          <div className="col-lg-7">
            <span className="badge rounded-pill bg-warning text-dark px-3 py-2 mb-4">
              AVAILABLE FOR FREELANCE WORK
            </span>

            <h1 className="display-2 fw-bold mb-4">
              Hi, I'm Deepak Gautam.
              <br />
              <span className="text-warning">Web Developer</span>
            </h1>

            <p className="lead text-secondary mb-4">
              I build modern, responsive and professional websites
              using React.js, JavaScript and Bootstrap.
              Let's create something amazing together.
            </p>

            <div className="d-flex flex-wrap gap-3">
              <a href="#contact" className="btn btn-dark btn-lg rounded-pill px-4">
                Hire Me ↗
              </a>

              <a href="#projects" className="btn btn-outline-dark btn-lg rounded-pill px-4">
                View Projects
              </a>
            </div>

            <div className="row mt-5">
              <div className="col-4">
                <h3 className="fw-bold">10+</h3>
                <p className="text-secondary">Projects</p>
              </div>
              <div className="col-4">
                <h3 className="fw-bold">15+</h3>
                <p className="text-secondary">Technologies</p>
              </div>
              <div className="col-4">
                <h3 className="fw-bold">100%</h3>
                <p className="text-secondary">Responsive</p>
              </div>
            </div>
          </div>

          <div className="col-lg-5 text-center">
            <div className="hero-image-wrapper">
              <img
                src="/images/Professional Portrait in Navy Suit.png"
                alt="Deepak Gautam"
                className="img-fluid rounded-4 shadow-lg hero-image"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero

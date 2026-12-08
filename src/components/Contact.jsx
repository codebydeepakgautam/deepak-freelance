
import React, { useState } from 'react'

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  })

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const phone = '917830672047'

    const text = `Hello Deepak!

Name: ${form.name}
Email: ${form.email}
Service: ${form.service}
Message: ${form.message}`

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(text)}`,
      '_blank'
    )
  }

  return (
    <section id="contact" className="contact-section py-5">
      <div className="container py-5">

        <div className="text-center mb-5">
          <span className="badge bg-light text-primary mb-3">
            CONTACT ME
          </span>

          <h2 className="display-5 fw-bold text-white">
            Let's Work Together
          </h2>

          <p className="text-white-50">
            Have a project in mind? Let's discuss it.
          </p>
        </div>

        <div className="row g-5">

          <div className="col-lg-5 text-white">
            <h3 className="fw-bold mb-4">Get In Touch</h3>

            <p className="text-white-50">
              I'm available for freelance projects and collaborations.
              Feel free to contact me.
            </p>

            <div className="contact-info mt-4">
              <h6>Email</h6>
              <p>codebydeepak@gmail.com</p>

              <h6>WhatsApp</h6>
              <p>+91 7830672047</p>

              <h6>Location</h6>
              <p>Noida, Uttar Pradesh, India</p>
            </div>

            <a
              href="https://wa.me/917830672047"
              target="_blank"
              rel="noreferrer"
              className="btn btn-success rounded-pill px-4 mt-3"
            >
              Chat on WhatsApp ↗
            </a>
          </div>

          <div className="col-lg-7">
            <form onSubmit={handleSubmit} className="contact-form p-4 p-md-5 rounded-4">

              <div className="mb-3">
                <label className="form-label">Your Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Your Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Select Service</label>
                <select
                  name="service"
                  className="form-select"
                  value={form.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose a service</option>
                  <option>Website Development</option>
                  <option>React.js Development</option>
                  <option>Shopify Development</option>
                  <option>WordPress Development</option>
                  <option>API Integration</option>
                </select>
              </div>

              <div className="mb-4">
                <label className="form-label">Project Details</label>
                <textarea
                  name="message"
                  className="form-control"
                  rows="4"
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary w-100 rounded-pill py-3">
                Send Message on WhatsApp ↗
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact

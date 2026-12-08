
import React from 'react'

function Footer() {
  return (
    <footer className="footer-section py-4">
      <div className="container">
        <div className="row align-items-center text-center text-md-start">
          <div className="col-md-6">
            <h4 className="fw-bold text-white">
              Deepak Web solutions<span className="text-info">.</span>
            </h4>
            <p className="text-white-50 mb-0">
              Freelance Web Developer
            </p>
          </div>

          <div className="col-md-6 text-md-end mt-3 mt-md-0">
            <a href="https://github.com/codebydeepakgautam"
              target="_blank" rel="noreferrer">GitHub</a>

            <a href="https://www.linkedin.com/in/deepak-gautam-7610b8362/"
              target="_blank" rel="noreferrer">LinkedIn</a>

            <p className="text-white-50 mt-3 mb-0">
              © 2026 Deepak Gautam. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

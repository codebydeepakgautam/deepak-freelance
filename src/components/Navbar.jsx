
import React from 'react'

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white py-3">
      <div className="container">
        <a className="navbar-brand fw-bold fs-3" href="#">
        Deepak Web solutions<span className="text-warning">.</span>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav mx-auto gap-lg-3">
            <li className="nav-item"><a className="nav-link" href="#home">Home</a></li>
            <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
            <li className="nav-item"><a className="nav-link" href="#services">Services</a></li>
            <li className="nav-item"><a className="nav-link" href="#projects">Projects</a></li>
            <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
          </ul>

          <a href="#contact" className="btn btn-dark rounded-pill px-4">
            Hire Me ↗
          </a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

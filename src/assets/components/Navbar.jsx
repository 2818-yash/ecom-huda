import React, { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
  
      <div className="top-navbar bg-dark text-light py-2 d-none d-lg-block">
        <div className="container d-flex justify-content-between align-items-center">
          <div>
            <i className="fa fa-envelope me-2"></i>
            <a href="mailto:info@company.com" className="text-light text-decoration-none me-3">idea@company.com</a>
            <i className="fa fa-phone me-2"></i>
            <a href="tel:010-020-0340" className="text-light text-decoration-none">+91 741050-00000</a>
          </div>
          <div>
            <a href="#" className="text-light me-3"><i className="fab fa-facebook-f"></i></a>
            <a href="#" className="text-light me-3"><i className="fab fa-instagram"></i></a>
            <a href="#" className="text-light me-3"><i className="fab fa-twitter"></i></a>
            <a href="#" className="text-light"><i className="fab fa-linkedin"></i></a>
          </div>
        </div>
      </div>

    
      <nav className={`navbar navbar-expand-lg main-navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container d-flex justify-content-between align-items-center">
          <NavLink className="navbar-brand" to="/"><h1 className="logo">Huda</h1></NavLink>

          <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#main_nav">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="main_nav">
            <ul className="navbar-nav mx-auto">
              <li className="nav-item"><NavLink to="/" className="nav-link">Home</NavLink></li>
              <li className="nav-item"><NavLink to="/about" className="nav-link">About</NavLink></li>
              <li className="nav-item"><NavLink to="/shop" className="nav-link">Shop</NavLink></li>
              <li className="nav-item"><NavLink to="/contact" className="nav-link">Contact</NavLink></li>
            </ul>

            <div className="navbar-icons d-flex align-items-center">
              <a href="#" className="nav-icon position-relative text-decoration-none">
                <i className="fa fa-fw fa-cart-arrow-down"></i>
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-light text-dark">7</span>
              </a>
              <a href="#" className="nav-icon position-relative text-decoration-none ms-3">
                <i className="fa fa-fw fa-user"></i>
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-light text-dark">+99</span>
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar

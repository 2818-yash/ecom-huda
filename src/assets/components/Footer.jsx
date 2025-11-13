import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="site-footer bg-dark text-light">
      <div className="container">
        <div className="row">
          <div className="col-md-4 pt-5">
            <h2 className="footer-logo text-success border-bottom pb-3 border-light">Huda Shop</h2>
            <ul className="footer-contact list-unstyled">
              <li><i className="fas fa-map-marker-alt me-2"></i>Borivali West Mumbai 400066</li>
              <li>
                <i className="fa fa-phone me-2"></i>
                <a href="tel:010-020-0340" className="text-decoration-none text-light">+91 74105-00000</a>
              </li>
              <li>
                <i className="fa fa-envelope me-2"></i>
                <a href="mailto:info@company.com" className="text-decoration-none text-light">idea@company.com</a>
              </li>
            </ul>
          </div>

          <div className="col-md-4 pt-5">
            <h2 className="footer-title border-bottom pb-3 border-light">Products</h2>
            <ul className="footer-links list-unstyled">
              <li><a href="#" className="text-decoration-none text-light">Luxury</a></li>
              <li><a href="#" className="text-decoration-none text-light">Sport Wear</a></li>
              <li><a href="#" className="text-decoration-none text-light">Men's Shoes</a></li>
              <li><a href="#" className="text-decoration-none text-light">Women's Shoes</a></li>
              <li><a href="#" className="text-decoration-none text-light">Popular Dress</a></li>
              <li><a href="#" className="text-decoration-none text-light">Gym Accessories</a></li>
              <li><a href="#" className="text-decoration-none text-light">Sport Shoes</a></li>
            </ul>
          </div>

          <div className="col-md-4 pt-5">
            <h2 className="footer-title border-bottom pb-3 border-light">Further Info</h2>
            <ul className="footer-links list-unstyled">
              <li><a href="#" className="text-decoration-none text-light">Home</a></li>
              <li><a href="#" className="text-decoration-none text-light">About Us</a></li>
              <li><a href="#" className="text-decoration-none text-light">Shop Locations</a></li>
              <li><a href="#" className="text-decoration-none text-light">FAQs</a></li>
              <li><a href="#" className="text-decoration-none text-light">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="row align-items-center text-light my-4">
          <div className="col-12">
            <hr className="border-light" />
          </div>

          <div className="col-md-6">
            <ul className="footer-social list-inline mb-0">
              <li className="list-inline-item">
                <a href="http://facebook.com/" target="_blank" rel="noreferrer" className="social-link">
                  <i className="fab fa-facebook-f"></i>
                </a>
              </li>
              <li className="list-inline-item">
                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="social-link">
                  <i className="fab fa-instagram"></i>
                </a>
              </li>
              <li className="list-inline-item">
                <a href="https://twitter.com/" target="_blank" rel="noreferrer" className="social-link">
                  <i className="fab fa-twitter"></i>
                </a>
              </li>
              <li className="list-inline-item">
                <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="social-link">
                  <i className="fab fa-linkedin"></i>
                </a>
              </li>
            </ul>
          </div>

          <div className="col-md-6">
            <form className="footer-subscribe d-flex">
              <input type="email" className="form-control bg-dark border-light me-2" placeholder="Email address" />
              <button className="btn btn-success text-light">Subscribe</button>
            </form>
          </div>
        </div>
      </div>

      <div className="footer-bottom bg-black py-3">
        <div className="container text-center">
          <p className="mb-0">
            © {new Date().getFullYear()} Yash Srivastava — All Rights Reserved. Huda Shop | Designed by{' '}
            <a href="https://www.instagram.com/yyaassh____?igsh=MTBwbDhwdDRsenY0Ng==" target="_blank" rel="noreferrer" className="text-success text-decoration-none">
              Yash Rajesh Srivastava
            </a>
          </p>
        </div>
      </div>

    
    </footer>
  )
}

export default Footer

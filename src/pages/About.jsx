import React from 'react'
import '../assets/components/About.css'


const About = () => {
  return (
    <>
  
      <section className="about-hero bg-success text-white py-5">
        <div className="container">
          <div className="row align-items-center py-4">
            <div className="col-md-7">
              <h1 className="display-5 fw-bold">About Huda Shop</h1>
              <p className="lead mt-3">
                Welcome to <strong>Huda Shop</strong> — your trusted online destination for premium products at
                affordable prices. We blend quality, style, and technology to deliver an exceptional shopping
                experience you can rely on.
              </p>
            </div>
            <div className="col-md-5 text-center">
              <img
                src="public/assets/img/about-hero.svg"
                alt="About Illustration"
                className="img-fluid rounded shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>


      <section className="container py-5">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <img
              src="public/assets/img/about-page.jpg"
              alt="Our Story"
              className="img-fluid rounded-3 shadow"
              width={550}
              height={250}
              />
          </div>
          <div className="col-lg-6">
            <h2 className="fw-bold mb-3">Our Story</h2>
            <p className="text-muted">
              Huda Shop started with a simple vision — to create a digital marketplace where quality meets
              affordability. We handpick our collections from trusted brands to ensure our customers get only the
              best.
            </p>
            <p className="text-muted">
              From small beginnings to a growing online community, our mission remains the same: to make shopping
              easier, faster, and more enjoyable for everyone.
            </p>
          </div>
        </div>
      </section>

    
      <section className="bg-light py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">What We Offer</h2>
          <div className="row">
            {[
              { icon: 'fa-truck', title: 'Fast Delivery', desc: 'Get your products delivered on time, every time.' },
              { icon: 'fa-undo', title: 'Easy Returns', desc: 'Simple return policies for a worry-free shopping experience.' },
              { icon: 'fa-percent', title: 'Best Deals', desc: 'Exclusive discounts and offers across top categories.' },
              { icon: 'fa-headset', title: '24/7 Support', desc: 'Our team is always here to help you.' },
            ].map((service, i) => (
              <div key={i} className="col-md-6 col-lg-3 mb-4">
                <div className="card border-0 shadow-sm h-100 p-4 service-box">
                  <div className="icon mb-3">
                    <i className={`fa ${service.icon} fa-2x text-success`}></i>
                  </div>
                  <h5 className="fw-bold">{service.title}</h5>
                  <p className="text-muted small mb-0">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

   
      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Our Trusted Brands</h2>
          <div className="row justify-content-center align-items-center">
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className="col-6 col-md-3 mb-4">
                <img
                  src={`assets/img/brand_0${num}.png`}
                  alt={`Brand ${num}`}
                  className="img-fluid brand-logo"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default About

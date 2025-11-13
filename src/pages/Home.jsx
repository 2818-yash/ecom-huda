import React, { useEffect } from 'react'
import '../assets/components/HeroCarousel.css'

const Home = () => {
  useEffect(() => {
    const carouselElement = document.getElementById('homeCarousel')

    if (carouselElement && window.bootstrap && !carouselElement.__carousel) {
      carouselElement.__carousel = new window.bootstrap.Carousel(carouselElement, {
        interval: 2500, 
        ride: 'carousel',
        pause: false, 
        touch: true
      })
    }
  }, [])

  return (
    <>

      <div
        id="homeCarousel"

        className="carousel slide carousel-fade"
        data-bs-ride="carousel"
        data-bs-interval="2500"
      >


        <div className="carousel-indicators">
          <button type="button" data-bs-target="#homeCarousel" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#homeCarousel" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#homeCarousel" data-bs-slide-to="2"></button>
        </div>

     
        <div className="carousel-inner">

      
          <div className="carousel-item active">
            <div className="container">
              <div className="row p-5 align-items-center">
                <div className="col-md-8 col-lg-6 order-lg-last text-center">
                  <img src="assets/img/banner_img_01.jpg" className="img-fluid rounded shadow-lg" alt="Banner 1" />
                </div>
                <div className="col-lg-6 text-white">
                  <h1 className="h1 fw-bold">Welcome to <span className="text-warning">Huda Shop</span></h1>
                  <h3 className="h3">Stylish, Smart, and Affordable</h3>
                  <p className="lead">
                    Explore the best collection of premium-quality products that combine modern design with everyday comfort.
                  </p>
                </div>
              </div>
            </div>
          </div>

      
          <div className="carousel-item">
            <div className="container">
              <div className="row p-5 align-items-center">
                <div className="col-md-8 col-lg-6 order-lg-last text-center">
                  <img src="assets/img/banner_img_02.jpg" className="img-fluid rounded shadow-lg" alt="Banner 2" />
                </div>
                <div className="col-lg-6 text-white">
                  <h1 className="h1 fw-bold">Comfort & Style</h1>
                  <h3 className="h3">Every product tells a story</h3>
                  <p className="lead">
                    Discover your perfect fit from our exclusive product range — carefully curated to suit your lifestyle.
                  </p>
                </div>
              </div>
            </div>
          </div>

      
          <div className="carousel-item">
            <div className="container">
              <div className="row p-5 align-items-center">
                <div className="col-md-8 col-lg-6 order-lg-last text-center">
                  <img src="assets/img/banner_img_03.jpg" className="img-fluid rounded shadow-lg" alt="Banner 3" />
                </div>
                <div className="col-lg-6 text-white">
                  <h1 className="h1 fw-bold">Quality You Can Trust</h1>
                  <h3 className="h3">Made for You</h3>
                  <p className="lead">
                    Our commitment to quality ensures you always get products that look great and last long.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>


        <button className="carousel-control-prev" type="button" data-bs-target="#homeCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button className="carousel-control-next" type="button" data-bs-target="#homeCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>

      </div>


      <section className="container py-5">
        <div className="row text-center pt-3">
          <div className="col-lg-6 m-auto">
            <h1 className="h1">Categories of The Month</h1>
            <p>Shop by category and discover the latest trends in fashion and accessories.</p>
          </div>
        </div>

        <div className="row">
          {[
            { img: 'category_img_01.jpg', title: 'Watches' },
            { img: 'category_img_02.jpg', title: 'Shoes' },
            { img: 'category_img_03.jpg', title: 'Accessories' },
          ].map((cat, i) => (
            <div key={i} className="col-12 col-md-4 p-5 mt-3 text-center">
              <img src={`assets/img/${cat.img}`} className="rounded-circle img-fluid border" alt={cat.title} />
              <h5 className="mt-3 mb-3">{cat.title}</h5>
              <p><a className="btn btn-success text-light">Go Shop</a></p>
            </div>
          ))}
        </div>
      </section>

 
      <section className="bg-light py-5">
        <div className="container">
          <div className="row text-center py-3">
            <div className="col-lg-6 m-auto">
              <h1 className="h1">Featured Products</h1>
              <p>Hand-picked selections from our latest collections.</p>
            </div>
          </div>

          <div className="row">
            {[
              { img: 'feature_prod_01.jpg', title: 'Gym Weight', price: '$240.00', rating: 3 },
              { img: 'feature_prod_02.jpg', title: 'Cloud Nike Shoes', price: '$480.00', rating: 3 },
              { img: 'feature_prod_03.jpg', title: 'Summer Adidas Shoes', price: '$360.00', rating: 5 },
            ].map((prod, i) => (
              <div key={i} className="col-12 col-md-4 mb-4">
                <div className="card h-100 border-0 shadow-sm">
                  <img src={`assets/img/${prod.img}`} className="card-img-top" alt={prod.title} />
                  <div className="card-body">
                    <ul className="list-unstyled d-flex justify-content-between mb-3">
                      <li>
                        {Array.from({ length: 5 }).map((_, star) => (
                          <i
                            key={star}
                            className={`fa fa-star ${star < prod.rating ? 'text-warning' : 'text-muted'}`}
                          ></i>
                        ))}
                      </li>
                      <li className="text-muted">{prod.price}</li>
                    </ul>
                    <h5 className="card-title">{prod.title}</h5>
                    <p className="card-text text-muted small">High-quality design for style and performance.</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Home

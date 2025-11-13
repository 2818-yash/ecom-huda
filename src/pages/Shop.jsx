
import React, { useState, useEffect } from 'react'
import '../assets/components/Shop.css'


const Shop = () => {
  const [openCategory, setOpenCategory] = useState('gender')

  const toggleCategory = (category) => {
    setOpenCategory(openCategory === category ? null : category)
  }

  useEffect(() => {
    const multiCarousel = document.getElementById('multi-item-example')
    if (multiCarousel && window.bootstrap && !multiCarousel.__carousel) {
      multiCarousel.__carousel = new window.bootstrap.Carousel(multiCarousel, {
        interval: 4000,
        ride: 'carousel'
      })
    }
  }, [])

  const products = [
    'shop_01.jpg', 'shop_02.jpg', 'shop_03.jpg',
    'shop_04.jpg', 'shop_05.jpg', 'shop_06.jpg',
    'shop_07.jpg', 'shop_08.jpg', 'shop_09.jpg'
  ]

  return (
    <>
      <section className="container py-5">
        <div className="row">
          <aside className="col-lg-3">
            <h2 className="h2 pb-4">Categories</h2>

            <div className="category-group">
              <h3
                className="d-flex justify-content-between align-items-center h5 category-title"
                onClick={() => toggleCategory('gender')}
              >
                Gender
                <i className={`fa fa-chevron-${openCategory === 'gender' ? 'up' : 'down'}`}></i>
              </h3>
              {openCategory === 'gender' && (
                <ul className="list-unstyled ps-3">
                  <li><a className="text-decoration-none" href="#">Men</a></li>
                  <li><a className="text-decoration-none" href="#">Women</a></li>
                </ul>
              )}
            </div>

            <div className="category-group">
              <h3
                className="d-flex justify-content-between align-items-center h5 category-title"
                onClick={() => toggleCategory('sale')}
              >
                Sale
                <i className={`fa fa-chevron-${openCategory === 'sale' ? 'up' : 'down'}`}></i>
              </h3>
              {openCategory === 'sale' && (
                <ul className="list-unstyled ps-3">
                  <li><a className="text-decoration-none" href="#">Sport</a></li>
                  <li><a className="text-decoration-none" href="#">Luxury</a></li>
                </ul>
              )}
            </div>

            <div className="category-group">
              <h3
                className="d-flex justify-content-between align-items-center h5 category-title"
                onClick={() => toggleCategory('product')}
              >
                Product
                <i className={`fa fa-chevron-${openCategory === 'product' ? 'up' : 'down'}`}></i>
              </h3>
              {openCategory === 'product' && (
                <ul className="list-unstyled ps-3">
                  <li><a className="text-decoration-none" href="#">Bag</a></li>
                  <li><a className="text-decoration-none" href="#">Sweater</a></li>
                  <li><a className="text-decoration-none" href="#">Sunglass</a></li>
                </ul>
              )}
            </div>
          </aside>

          <div className="col-lg-9">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <ul className="list-inline mb-0">
                <li className="list-inline-item"><a className="h3 text-dark text-decoration-none" href="#">All</a></li>
                <li className="list-inline-item"><a className="h3 text-dark text-decoration-none" href="#">Men’s</a></li>
                <li className="list-inline-item"><a className="h3 text-dark text-decoration-none" href="#">Women’s</a></li>
              </ul>
              <select className="form-select w-auto">
                <option>Featured</option>
                <option>A to Z</option>
                <option>Item</option>
              </select>
            </div>

            <div className="row">
              {products.map((img, i) => (
                <div key={i} className="col-md-4 mb-4">
                  <div className="card border-0 shadow-sm">
                    <div className="position-relative">
                      <img className="card-img-top" src={`assets/img/${img}`} alt={`Product ${i + 1}`} />
                      <div className="card-img-overlay d-flex align-items-center justify-content-center">
                        <ul className="list-unstyled d-flex flex-column">
                          <li><button className="btn btn-success text-white"><i className="far fa-heart"></i></button></li>
                          <li><button className="btn btn-success text-white mt-2"><i className="far fa-eye"></i></button></li>
                          <li><button className="btn btn-success text-white mt-2"><i className="fas fa-cart-plus"></i></button></li>
                        </ul>
                      </div>
                    </div>
                    <div className="card-body text-center">
                      <a href="#" className="h5 text-decoration-none d-block mb-2">Oupidatat non</a>
                      <p className="text-muted">Rs.250.00</p>
                      <div>
                        {[1, 2, 3, 4, 5].map(star => (
                          <i key={star} className={`fa fa-star ${star <= 3 ? 'text-warning' : 'text-muted'}`}></i>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="d-flex justify-content-end mt-4">
              <ul className="pagination pagination-lg">
                <li className="page-item disabled"><a className="page-link active">1</a></li>
                <li className="page-item"><a className="page-link text-dark">2</a></li>
                <li className="page-item"><a className="page-link text-dark">3</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Shop

import React, { useEffect } from 'react'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import '../assets/components/Contact.css' 

const Contact = () => {
  useEffect(() => {
    const mapContainer = document.getElementById('mapid')

    if (mapContainer && !mapContainer._leaflet_id) {

      const map = L.map('mapid').setView([19.0760, 72.8777], 13)

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: 'Map data © OpenStreetMap contributors',
        maxZoom: 18
      }).addTo(map)

      L.marker([19.0760, 72.8777])
        .addTo(map)
        .bindPopup('<b>Huda</b> ECommerce Template<br/>Mumbai, India.')
        .openPopup()

      map.scrollWheelZoom.disable()
      map.touchZoom.disable()
    }
  }, [])

  return (
    <>
      <div className="container-fluid bg-light py-5">
        <div className="col-md-6 m-auto text-center">
          <h1 className="h1 fw-bold">Contact Us</h1>
          <p className="lead text-muted">
            We’d love to hear from you! Fill out the form below or find us on the map.
          </p>
        </div>
      </div>

      <div id="mapid" style={{ width: '100%', height: '450px' }}></div>

      <div className="container py-5">
        <div className="row py-5">
          <form className="col-md-9 m-auto">
            <div className="row">
              <div className="form-group col-md-6 mb-3">
                <label htmlFor="name" className="fw-semibold">Name</label>
                <input type="text" className="form-control mt-1" id="name" placeholder="Enter your name" />
              </div>
              <div className="form-group col-md-6 mb-3">
                <label htmlFor="email" className="fw-semibold">Email</label>
                <input type="email" className="form-control mt-1" id="email" placeholder="Enter your email" />
              </div>
            </div>
            <div className="mb-3">
              <label htmlFor="subject" className="fw-semibold">Subject</label>
              <input type="text" className="form-control mt-1" id="subject" placeholder="Write your subject" />
            </div>
            <div className="mb-3">
              <label htmlFor="message" className="fw-semibold">Message</label>
              <textarea className="form-control mt-1" id="message" placeholder="Type your message" rows="8"></textarea>
            </div>
            <div className="text-end mt-3">
              <button type="submit" className="btn btn-success btn-lg px-4">Let’s Talk</button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default Contact

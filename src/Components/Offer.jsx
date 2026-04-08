import React from 'react'
import './Offer.css'

import { FaShoppingCart } from "react-icons/fa";

const Offer = () => {
  return (
    
    <section className="offer-section">
      <div className="container">
        <div className="row g-4 justify-content-center">

          {/* CARD 1 */}
          <div className="col-lg-6 col-md-10">
            <div className="offer-card d-flex align-items-center p-4 " data-aos="zoom-out-down">

              <div className="img-wrapper">
                <img
                  src="https://images.unsplash.com/photo-1550547660-d9450f859349"
                  alt="burger"
                  className="offer-img"
                />
              </div>

              <div className="ms-4 text-white">
                <h5 className="offer-subtitle">Tasty Thursdays</h5>
                <h2 className="offer-title">
                  20% <span>off</span>
                </h2>

                <button className="btn btn-warning rounded-pill px-4">
                  Order Now <FaShoppingCart className="ms-2" />
                </button>
              </div>

            </div>
          </div>

          {/* CARD 2 */}
          <div className="col-lg-6 col-md-10">
            <div className="offer-card d-flex align-items-center p-4" data-aos="zoom-out-down">

              <div className="img-wrapper">
                <img
                  src="https://images.unsplash.com/photo-1550547660-d9450f859349"
                  alt="pizza"
                  className="offer-img"
                />
              </div>

              <div className="ms-4 text-white">
                <h5 className="offer-subtitle">Pizza Days</h5>
                <h2 className="offer-title">
                  15% <span>off</span>
                </h2>

                <button className="btn btn-warning rounded-pill px-4">
                  Order Now <FaShoppingCart className="ms-2" />
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Offer

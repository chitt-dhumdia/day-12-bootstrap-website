import './Hero.css'

import React from 'react'

const Hero = () => {
  return (
    <>
      <div className="hero-section d-flex align-items-center">
      <div className="container">
        <div className="row">
          
          {/* LEFT CONTENT */}
          <div className="col-md-6 text-white">
            
            <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel" data-aos="fade-right"
     data-aos-easing="ease-in-sine" data-aos-delay="900" data-aos-duration="1000">
              
              <div className="carousel-inner">

                {/* SLIDE 1 */}
                <div className="carousel-item active">
                  <h1 className="hero-title">Fast Food Restaurant</h1>
                  <p className="hero-text">
                    Delicious burgers, crispy fries, and mouth-watering combos waiting for you.
                  </p>
                  <button className="btn btn-warning px-4 py-2 rounded-pill">
                    Order Now
                  </button>
                </div>

                {/* SLIDE 2 */}
                <div className="carousel-item">
                  <h1 className="hero-title">Best Burger In Town</h1>
                  <p className="hero-text">
                    Taste the juiciest burgers made with fresh ingredients.
                  </p>
                  <button className="btn btn-warning px-4 py-2 rounded-pill">
                    Explore Menu
                  </button>
                </div>

                {/* SLIDE 3 */}
                <div className="carousel-item">
                  <h1 className="hero-title">Hot & Crispy Fries</h1>
                  <p className="hero-text">
                    Golden fries with perfect crunch – try now!
                  </p>
                  <button className="btn btn-warning px-4 py-2 rounded-pill">
                    Order Now
                  </button>
                </div>

              </div>

              {/* DOT INDICATORS */}
              <div className="carousel-indicators custom-dots">
                <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active"></button>
                <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1"></button>
                <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2"></button>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
    </>
  )
}

export default Hero

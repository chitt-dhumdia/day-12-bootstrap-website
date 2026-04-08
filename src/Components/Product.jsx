import React from 'react'
import './Product.css'
import AOS from 'aos';
import 'aos/dist/aos.css';

import { FaShoppingCart } from "react-icons/fa";

const Product = () => {
  return (
    <section className="product-section">
      <div className="container">
        <div className='menu-heading text-center mb-5 '>

            <h3 className='fs-2 menu-h' data-aos="fade-up">OUR MENU</h3>

        </div>
        <div className="row mt-4 g-4">

          {/* CARD 1 */}
          <div className="col-lg-4 col-md-6">
            <div className="product-card" data-aos="fade-up"
     data-aos-anchor-placement="center-bottom" data-aos-delay="50" data-aos-easing="ease-in-sine" data-aos-duration="500">

              <div className="product-top">
                <img
                  src="https://themewagon.github.io/feane/images/f6.png"
                  alt="pizza"
                />
              </div>

              <div className="product-bottom text-white">
                <h5>Delicious Pizza</h5>
                <p>
                  Veniam debitis quaerat officiis quasi cupiditate quo,
                  quisquam velit, magnam voluptatem repellendus sed eaque
                </p>

                <div className="d-flex justify-content-between align-items-center mt-3">
                  <span>$20</span>

                  <button className="cart-btn">
                    <FaShoppingCart />
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* CARD 2 */}
          <div className="col-lg-4 col-md-6">
            <div className="product-card" data-aos="fade-up"
     data-aos-anchor-placement="center-bottom" data-aos-delay="150" data-aos-easing="ease-in-sine" data-aos-duration="500">

              <div className="product-top">
                <img
                  src="https://themewagon.github.io/feane/images/f7.png"
                  alt="burger"
                />
              </div>

              <div className="product-bottom text-white">
                <h5>Delicious Burger</h5>
                <p>
                  Veniam debitis quaerat officiis quasi cupiditate quo,
                  quisquam velit, magnam voluptatem repellendus sed eaque
                </p>

                <div className="d-flex justify-content-between align-items-center mt-3">
                  <span>$15</span>

                  <button className="cart-btn">
                    <FaShoppingCart />
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* CARD 3 */}
          <div className="col-lg-4 col-md-6">
            <div className="product-card" data-aos="fade-up"
     data-aos-anchor-placement="center-bottom" data-aos-delay="200" data-aos-easing="ease-in-sine" data-aos-duration="500">

              <div className="product-top">
                <img
                  src="https://themewagon.github.io/feane/images/f6.png"
                  alt="pizza"
                />
              </div>

              <div className="product-bottom text-white">
                <h5>Delicious Pizza</h5>
                <p>
                  Veniam debitis quaerat officiis quasi cupiditate quo,
                  quisquam velit, magnam voluptatem repellendus sed eaque
                </p>

                <div className="d-flex justify-content-between align-items-center mt-3">
                  <span>$17</span>

                  <button className="cart-btn">
                    <FaShoppingCart />
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>
        <div className="row mt-4 g-4">

          {/* CARD 1 */}
          <div className="col-lg-4 col-md-6">
            <div className="product-card" data-aos="fade-up"
     data-aos-anchor-placement="center-bottom" data-aos-delay="50" data-aos-easing="ease-in-sine" data-aos-duration="500">

              <div className="product-top">
                <img
                  src="https://themewagon.github.io/feane/images/f6.png"
                  alt="pizza"
                />
              </div>

              <div className="product-bottom text-white">
                <h5>Delicious Pizza</h5>
                <p>
                  Veniam debitis quaerat officiis quasi cupiditate quo,
                  quisquam velit, magnam voluptatem repellendus sed eaque
                </p>

                <div className="d-flex justify-content-between align-items-center mt-3">
                  <span>$20</span>

                  <button className="cart-btn">
                    <FaShoppingCart />
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* CARD 2 */}
          <div className="col-lg-4 col-md-6">
            <div className="product-card" data-aos="fade-up"
     data-aos-anchor-placement="center-bottom" data-aos-delay="150" data-aos-easing="ease-in-sine" data-aos-duration="500">

              <div className="product-top">
                <img
                  src="https://themewagon.github.io/feane/images/f7.png"
                  alt="burger"
                />
              </div>

              <div className="product-bottom text-white">
                <h5>Delicious Burger</h5>
                <p>
                  Veniam debitis quaerat officiis quasi cupiditate quo,
                  quisquam velit, magnam voluptatem repellendus sed eaque
                </p>

                <div className="d-flex justify-content-between align-items-center mt-3">
                  <span>$15</span>

                  <button className="cart-btn">
                    <FaShoppingCart />
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* CARD 3 */}
          <div className="col-lg-4 col-md-6">
            <div className="product-card" data-aos="fade-up"
     data-aos-anchor-placement="center-bottom" data-aos-delay="200" data-aos-easing="ease-in-sine" data-aos-duration="500">

              <div className="product-top">
                <img
                  src="https://themewagon.github.io/feane/images/f6.png"
                  alt="pizza"
                />
              </div>

              <div className="product-bottom text-white">
                <h5>Delicious Pizza</h5>
                <p>
                  Veniam debitis quaerat officiis quasi cupiditate quo,
                  quisquam velit, magnam voluptatem repellendus sed eaque
                </p>

                <div className="d-flex justify-content-between align-items-center mt-3">
                  <span>$17</span>

                  <button className="cart-btn">
                    <FaShoppingCart />
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Product

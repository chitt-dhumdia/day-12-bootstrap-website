import React from 'react'
import './Header.css'
import { FaShoppingCart } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";

const Header = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg w-100">
  <div className="container-fluid">
   
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse d-flex justify-content-around" id="navbarSupportedContent">
        <a className="navbar-brand ms-5 fs-2" href="#" data-aos="fade-down"  data-aos-easing="ease-in-sine" data-aos-duration="1000">Feane</a>
      <ul className="navbar-nav  mb-2  mb-lg-0 ">
        <li className="nav-item ms-3">
          <a className="nav-link  fs-5" aria-current="page" href="#" data-aos="fade-down"  data-aos-easing="ease-in-sine" data-aos-duration="1000">Home</a>
        </li>
        <li className="nav-item ms-3">
          <a className="nav-link fs-5" aria-current="page" href="#" data-aos="fade-down" data-aos-delay="50" data-aos-easing="ease-in-sine" data-aos-duration="1000">Menu</a>
        </li>
        <li className="nav-item ms-3">
          <a className="nav-link fs-5" aria-current="page" href="#" data-aos="fade-down" data-aos-delay="100" data-aos-easing="ease-in-sine" data-aos-duration="1000">About</a>
        </li>
        <li className="nav-item ms-3">
          <a className="nav-link fs-5" aria-current="page" href="#" data-aos="fade-down" data-aos-delay="150" data-aos-easing="ease-in-sine" data-aos-duration="1000">Book Table</a>
        </li>
      </ul>
      <ul className="navbar-nav mb-lg-0">
        <li className='me-4 mt-1' data-aos="fade-down" data-aos-delay="150" data-aos-easing="ease-in-sine" data-aos-duration="1000">
            <FaShoppingCart />
        </li>
        <li className='me-4 mt-1' data-aos="fade-down" data-aos-delay="200" data-aos-easing="ease-in-sine" data-aos-duration="1000">
            <FaUser />
        </li>
        <li className='me-4 mt-1' data-aos="fade-down" data-aos-delay="250" data-aos-easing="ease-in-sine" data-aos-duration="1000">
            <FaSearch />
        </li>
        <li className='me-4'>
            <button className='btn btn-warning me-5 rounded-5' data-aos="fade-down" data-aos-delay="300" data-aos-easing="ease-in-sine" data-aos-duration="1000">Order Online</button>
        </li>
      </ul>
    </div>
  </div>
</nav>
    </>
  )
}

export default Header

import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import Header from './Components/Header'
import Hero from './Components/Hero'
import Offer from './Components/Offer'
import Product from './Components/Product'
import Footer from './Components/Footer'

function App() {

  return (
    <>
      <Header/>
      <main>
        <Hero/>
        <Offer/>
        <Product/>
      </main>
      <Footer/>


    </>
  )
}

export default App

import React from 'react'
import Header from './components/Header'
import './app.css';
import Banner from './components/Banner';
import About from './components/About';
import Products from './components/Products';
import Partners from './components/Partners';
import Simple from './components/Simple';
import Footer from './components/Footer';


export default function App() {
  return (

    <div>
    <Header />
    <Banner />
    <About />
    <Products />
    <Partners />
    <Simple />
    <Footer />
    </div>
  )
}

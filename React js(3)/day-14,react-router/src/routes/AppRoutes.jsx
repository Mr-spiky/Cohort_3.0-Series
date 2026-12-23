import React from 'react'
import { Routes, Route } from 'react-router';
import Home from '../pages/Home.jsx';
import Productcard from '../pages/Products.jsx';
import About from '../pages/About.jsx';
import ProductDetail from '../pages/ProductDetail.jsx';

const AppRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Productcard />} />
        <Route path="/about" element={<About />} />
        <Route path="/detail/:id" element={<ProductDetail />} /> 
      </Routes>
    </div>
  )
}

export default AppRoutes

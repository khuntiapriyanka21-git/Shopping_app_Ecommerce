import { useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar/Navbar'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Shop from './Pages/Shop'
import Shop_category from './Pages/Shop_category'
import LoginSignup from './Pages/LoginSignup'
import Product from './Pages/Product'
import Cart from './Pages/Cart'

function App() {

  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Shop />} />
          <Route path='/mens' element={<Shop_category category="mens" />} />
          <Route path='/womens' element={<Shop_category category="womens" />} />
          <Route path='/kids' element={<Shop_category category="kids" />} />
          <Route path='/product' element={<Product />} />
          <Route path=':productId' element={<Product />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/login' element={<LoginSignup />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App

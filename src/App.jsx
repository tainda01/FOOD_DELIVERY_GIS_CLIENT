import React, { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import {Route, Routes} from 'react-router-dom'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import Footer from './components/Footer/Footer'
import LoginPopup from './components/LoginPopup/LoginPopup'
import Verify from './pages/Verify/Verify'
import MyOrders from './pages/MyOrders/MyOrders'
import SearchForm from './components/SearchForm/SearchForm'
import Account from './pages/Account/Account'

const App = () => {

  const [showLogin, setShowLogin] = useState(true)
  const [showSearchForm, setShowSearchForm] = useState(false)
  return (
    <>
    {showLogin?<LoginPopup setShowLogin={setShowLogin} />:<></>}
    {showSearchForm?<SearchForm setShowSearchForm={setShowSearchForm} />:<></>}
    <div className='app'>
      <Navbar setShowLogin={setShowLogin} setShowSearchForm={setShowSearchForm}/>
      <Routes>
        < Route path='/' element={<Home/>}/>
        < Route path='/cart' element={<Cart/>}/>
        < Route path='/order' element={<PlaceOrder/>}/>
        < Route path='/verify' element={<Verify/>}/>
        < Route path='/myorders' element={<MyOrders/>}/>
        < Route path='/account' element={<Account/>}/>
      </Routes>
    </div>
    <Footer/>
    </>
  )
}

export default App
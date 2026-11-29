import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Login from './log/Login'
import Register from './log/Register'
import Payment from './pages/Payment'

const App = () => {
  return (
    <div>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/register' element={<Register/>}/>
          <Route path='/payment' element={<Payment/>}/>
        </Routes>
    </div>
  )
}

export default App
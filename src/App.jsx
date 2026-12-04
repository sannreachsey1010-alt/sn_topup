import React from 'react'
import Navbar from './MLBB/components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './MLBB/pages/Home'
import Login from './MLBB/log/Login'
import Register from './MLBB/log/Register'
import Payment from './MLBB/pages/Payment'
import Footer from './MLBB/components/Footer'
import Home1 from './page/Home1'
import FreeFire from './FF/page/FreeFireHome'
import CardGame from './page/CardGame'
import Header from './page/Header'
import GameAcc from './page/GameAcc'
import DetailAcc from './page/DetailAcc'

const App = () => {
  return (
    <div>
      {/* <Navbar/> */}
      
        <Routes>
          
          <Route path='/' element={<Home1/>}/>
          <Route path='/home' element={<Home/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/register' element={<Register/>}/>
          <Route path='/payment' element={<Payment/>}/>
          <Route path='/freefire' element={<FreeFire/>}/>
          <Route path='/cardgame' element={<CardGame/>}/>
          <Route path='/gameacc' element={<GameAcc/>}/>
          <Route path='/detailacc' element={<DetailAcc/>}/>
        </Routes>
        {/* <Footer/> */}
    </div>
  )
}

export default App
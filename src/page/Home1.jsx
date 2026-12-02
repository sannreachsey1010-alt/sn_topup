import React from 'react'
import CardGame from './CardGame'
import Footer from '../MLBB/components/Footer'
import Navbar from '../MLBB/components/Navbar'
import BannerSN from './BannerSN'
import Header from './Header'

const Home1 = () => {
  return (
    <div>
      <Navbar/>
        <div className='w-full h-auto mt-18 rounded-b-2xl bg-gray-900'>
            <BannerSN/>
            <Header/>
            <CardGame/>
            <Footer/>

        </div>
    </div>
  )
}

export default Home1
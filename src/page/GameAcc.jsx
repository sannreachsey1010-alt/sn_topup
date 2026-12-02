import React from 'react'
import Navbar from '../MLBB/components/Navbar'
import Footer from '../MLBB/components/Footer'

const GameAcc = () => {
  return (
    <div>
        <Navbar/>
        <div className='w-full h-auto flex justify-center mt-20'>
            <div className='w-[82%] h-auto'>
            {/* title */}
            <div className='w-full h-[50px] flex items-center'>
                <h1 className='text-2xl font-bold font-sans'>MLBB Account Store</h1>
            </div>
            {/* filter */}
            <div className='w-full h-[60px]'>

            </div>
            {/* card acc */}
            <div>
                <h1>COMING SOON</h1>
            </div>

            </div>


        </div>
        <Footer/>
    </div>
  )
}

export default GameAcc
import React from 'react'
import bansn from '../image/bannersn.png'

const BannerSN = () => {
  return (
    <div>
        <div className='w-full h-auto flex justify-center px-4 sm:px-6 lg:px-8 mt-6 sm:mt-10 '>
            <div className='w-[85%] h-auto mt-5 border border-blue-300 rounded-2xl sm:w-[92%] md:w-[88%] lg:w-[85%] max-w-7xl mx-auto rounded-xl sm:rounded-2xl overflow-hidden shadow-lg shadow-blue-500/10'>
                <img className='w-full h-full rounded-2xl object-contain' src={bansn} alt="" />

            </div>

        </div>
    </div>
  )
}

export default BannerSN
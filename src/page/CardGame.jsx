import React from 'react'
import { IoLogoGameControllerB } from "react-icons/io";
import { cardgame } from '../data/gameCard';
import { Link } from 'react-router-dom'

// const grid = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5";

const CardGame = () => {
  return (
    <div>
        <div className='w-full h-auto flex justify-center'>
            <div className='w-[90%] md:w-[85%] h-auto mb-5'>
                {/* title */}
                <div className='w-full h-[100px]'>
                    <div className='w-full h-[60%] flex items-center'>
                        <h1 className='sm:text-2xl text-xl font-bold font-sans flex items-center gap-3 text-white'><IoLogoGameControllerB className='text-[26px] mt-0.5 text-blue-300 ' />Game Top-Up</h1>

                    </div>
                    <div className='w-full h-[40%] '>
                        <h1 className='text-xs font-bold text-white font-sans'>ALL GAMES</h1>

                    </div>

                </div>
                {/* Card */}
                <div className='w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-5 mb-5'>
                    {cardgame.map((item) => (
                        <Link key={item.id} to={item.link} className='w-[160px] h-[220px] rounded-xl hover:shadow-blue-300 hover:shadow-xs hover:scale-105 hover:border-blue-500 hover:border transition-all duration-200 ease-in-out bg-gray-700'>
                        {/* image */}
                        <div className='w-full h-[140px] flex justify-center items-center rounded-t-2xl '>
                            <div className='w-[95%] h-[95%] rounded-2xl'>
                                <img src={item.img} alt="" className='w-full h-full rounded-xl object-cover' />
                            </div>
                            

                        </div>
                        {/* name game */}
                        <div className='w-full h-[30px] flex justify-center items-center'>
                            <h1 className='text-sm sm:text-base lg:text-lg font-bold font-sans text-center text-blue-400'>{item.title}</h1>

                        </div>
                        {/* btn */}
                        <div className='w-full h-[50px] flex justify-center items-center'>
                            <button className='w-[150px] max-w-[150px] h-[32px] sm:h-[35px] font-bold text-white rounded-xl text-sm sm:text-lg bg-blue-400'>
                                <h1 className='mb-1'>Topup</h1>
                            </button>

                        </div>

                    </Link>
                    ))}
                    

                </div>
            </div>

        </div>
    </div>
  )
}

export default CardGame
import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div>
        <div className='w-full h-[50px] flex justify-center mt-5'>
            <div className='w-[82%] h-full flex gap-5'>
                <Link href="/cardgame">
                    <div className='w-[150px] h-[90%] flex justify-center items-center rounded-xl border hover:shadow-blue-600 hover:shadow-2xs transition-all duration-300 ease-in-out border-blue-400 bg-gray-900'>
                        <h1 className='text-[15px] font-bold text-white '>Topup Now</h1>

                    </div>
                </Link>

                <Link to="/gameacc">
                <div className='w-[150px] h-[90%] flex justify-center items-center rounded-xl border hover:shadow-2xs hover:shadow-blue-600 transition-all duration-300 ease-in-out border-blue-400 bg-gray-900'>
                        <h1 className='text-[15px] font-bold text-white'>Game Accounts</h1>
                    </div>
                </Link>

            </div>

        </div>
    </div>
  )
}

export default Header
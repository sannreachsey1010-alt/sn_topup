import React from 'react'
import { LuAsterisk } from "react-icons/lu";
import { FiUserCheck } from "react-icons/fi";
import { ffdiamond } from '../data/diamondff'; 
import { Link } from 'react-router-dom'

const Check = () => {
  return (
    <div>
        <div className='w-full h-auto mt-25 flex justify-center'>
            <div className='w-[85%] h-auto'>
                <div className='w-full h-[50px] flex items-center'>
                    <h1 className='text-2xl text-black font-bold font-sans'>Enter Account Info</h1>

                </div>
                {/* text input */}
                <div className='w-full h-[50px] flex items-center mt-2'>
                 <input type="text" className="w-full h-[40px] border rounded-[7px] pl-5" placeholder="Players ID"/>
                </div>  
                {/* check id*/}
                <div className='w-full h-[40px] mt-1'>
                    <button className="w-full h-[40px] rounded-[6px] flex items-center gap-3 justify-center shadow-2xl bg-blue-200 hover:bg-blue-300 transition">
                      <FiUserCheck /> Check ID
                    </button>

                </div>
                {/* all card */}
                <div className='w-full h-[50px] mt-5 flex items-center'>
                    <h1 className='text-2xl text-black font-bold font-sans'>Select Package</h1>

                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                {ffdiamond.map((item, i) => (
                  <Link to = "/payment" key={i} className="w-full min-h-[90px] flex items-center justify-between px-4 py-2 rounded-2xl hover:-translate-y-0.5 bg-blue-50 border border-blue-200 hover:shadow-blue-400 hover:shadow-lg transition-all duration-200">
                    <div className="min-w-0">
                      <h3 className="font-bold truncate">{item.title}</h3>
                      <p className="text-gray-400">{item.price}</p>
                    </div>
                    <div className="w-[60px] h-[65px] shrink-0 rounded-[75%] bg-blue-200 hover:bg-blue-400 transition-all duration-300">
                      <img className="w-full h-full object-contain pr-1 mt-1" src={item.image} alt="" />
                    </div>
                  </Link>
            ))}
          </div>

            </div>

        </div>
    </div>
  )
}

export default Check
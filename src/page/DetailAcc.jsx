import React from 'react'
import Navbar from '../MLBB/components/Navbar'
import Footer from '../MLBB/components/Footer'
import { picacc } from '../data/picacc'
import { FaArrowLeft } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { FaTelegramPlane } from "react-icons/fa";

const DetailAcc = () => {
  return (
    <div>
      <Navbar/>

      <Link to="/gameacc">
        <div className='w-[60%] h-[30px] ml-75 flex items-center mt-28 gap-0.5'>
        <FaArrowLeft className='text-[10px]' />
        <p className='text-xs'>Back</p>

      </div>
      </Link>
      <div className='w-full h-auto flex justify-center mt-2'>
        <div className='w-[60%] h-auto flex'>
          {/* pic acc */}
          <div className='h-auto w-[50%] '>
            {/* pic */}
            {picacc.map((item) => (
              <div className='w-[400px] h-[240px] mt-2 rounded-2xl'>
              <img className='w-full h-full object-cover rounded-2xl' src={item.img} alt="" />

            </div>
            
            ))}

          </div>
          {/* info */}
          <div className='h-full w-[50%]'>
            <div className='w-full h-[40px] mt-2'>
              <h1 className='text-2xl font-bold font-sans'>Selling account</h1>
            </div>

            <div className='w-full h-[40px]'>
              <h1 className='text-2xl font-bold font-sans text-blue-900'>$0.01</h1>
            </div>

            <div className='w-[70%] h-auto mt-5 flex'>
              <div className='w-[50%] h-full'>
                <p className="text-[15px] font-sans text-gray-400">
                  <p>Rank</p>
                  <p className='mt-2'>Heroes</p>
                  <p className='mt-2'>Skins</p>
                  <p className='mt-2'>Win rate</p>
                  <p className='mt-2 text-green-300'>100% Safe</p>
                </p>

              </div>
              <div className='w-[50%] h-full'>
                <p className="text-[15px] font-sans text-gray-400">
                  <p>58</p>
                  <p className='mt-2'>108</p>
                  <p className='mt-2'>154</p>
                  <p className='mt-2'>Kak</p>
                </p>

              </div>

            </div>
            {/* btn */}
            <div className='w-[350px] h-[90px] mt-5 rounded-2xl bg-blue-900'>
              <a href="https://t.me/sannreachsey1027">
              <div className='w-full h-[60%] flex justify-center items-center'>
                <div className='w-[320px] h-[40px] flex items-center gap-2 justify-center rounded-xl bg-blue-500'>
                  <FaTelegramPlane className='text-white mt-1' />
                  <p className='text-[15px] font-sans font-bold text-white'>Buy Now</p>
                </div>

              </div>

              </a>
              <div className='w-[95%] flex justify-center h-[40%]'>
                <p className='text-[10px] font-sans ml-4.5 text-gray-300'>Opens Telegram with our admin. Your message with this account is ready to send.</p>

              </div>

            </div>

          </div>

        </div>

      </div>

      <Footer/>      
    </div>
  )
}

export default DetailAcc
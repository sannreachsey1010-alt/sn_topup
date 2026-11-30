
import React from 'react'
import { Link } from 'react-router-dom'
import khqr from '../assets/khqr.png'
import { FaArrowLeft } from 'react-icons/fa'
import { pay } from '../data/pay'

const Payment = () => {
  return (
    <div className='min-h-screen bg-gray-50 px-4 py-10 mt-15'>

      <div className='max-w-xl mx-auto'>
          <Link to="/" className='flex items-center gap-2 text-gray-600 mb-8'>
          <FaArrowLeft />
          Back to Home
          </Link>
        

        <div className='bg-white rounded-2xl shadow-xl p-8'>

          <h1 className='text-2xl font-bold text-center'>
            KHQR Payment
          </h1>

          <p className='text-gray-500 text-center mt-2'>
            Scan QR Code to pay
          </p>

          {/* KHQR */}
          <div className='flex justify-center my-8'>
            <img src={khqr} alt='KHQR Payment' className='w-full max-w-[280px] object-contain rounded-2xl border'/>
          </div>

          <div className='text-center'>
            <h2 className='font-bold text-lg'>
              Scan to Pay
            </h2>

            <p className='text-sm text-gray-500 mt-2'>
              Please scan this KHQR code using your banking app.
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Payment

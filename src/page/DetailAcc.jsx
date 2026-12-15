// import React from 'react'
// import Navbar from '../MLBB/components/Navbar'
// import Footer from '../MLBB/components/Footer'
// import { picacc } from '../data/picacc'
// import { FaArrowLeft } from 'react-icons/fa'
// import { Link } from 'react-router-dom'
// import { FaTelegramPlane } from "react-icons/fa";

// const DetailAcc = () => {
//   return (
//     <div>
//       <Navbar/>
//       <Link to="/gameacc">
//         <div className='w-[60%] h-[30px] ml-75 flex items-center mt-28 gap-0.5 hover:text-blue-400'>
//         <FaArrowLeft className='text-[10px]' />
//         <p className='text-xs'>Back</p>

//       </div>
//       </Link>
//       <div className='w-full h-auto flex justify-center mt-2'>
//         <div className='w-[60%] h-auto flex '>
//           {/* pic acc */}
//           <div className='h-auto w-[50%] '>
//             {/* pic */}
//             {picacc.map((item) => (
//               <div className='w-[400px] h-[240px] mt-2 rounded-2xl'>
//               <img className='w-full h-full object-cover rounded-2xl' src={item.img} alt="" />

//             </div>
            
//             ))}

//           </div>
//           {/* info */}
//           <div className='w-[50%] h-fit sticky top-24 self-start'>
//             <div className='w-full h-[40px] mt-2'>
//               <h1 className='text-2xl font-bold font-sans'>Selling account</h1>
//             </div>

//             <div className='w-full h-[40px]'>
//               <h1 className='text-2xl font-bold font-sans text-blue-900'>$0.01
//               </h1>
//             </div>

//             <div className='w-[70%] h-auto mt-5 flex'>
//               <div className='w-[50%] h-full'>
//                 <p className="text-[15px] font-sans text-gray-400">
//                   <p>Rank</p>
//                   <p className='mt-2'>Heroes</p>
//                   <p className='mt-2'>Skins</p>
//                   <p className='mt-2'>Win rate</p>
//                   <p className='mt-2 text-green-300'>100% Safe</p>
//                 </p>

//               </div>
//               <div className='w-[50%] h-full'>
//                 <p className="text-[15px] font-sans text-gray-400">
//                   <p>58</p>
//                   <p className='mt-2'>108</p>
//                   <p className='mt-2'>154</p>
//                   <p className='mt-2'>Kak</p>
//                 </p>

//               </div>

//             </div>
//             {/* btn */}
//             <div className='w-[350px] h-[90px] mt-5 rounded-2xl bg-blue-900'>
//               <a href="https://t.me/sannreachsey1027">
//               <div className='w-full h-[60%] flex justify-center items-center'>
//                 <div className='w-[320px] h-[40px] flex items-center gap-2 justify-center rounded-xl bg-blue-500 hover:bg-blue-400'>
//                   <FaTelegramPlane className='text-white mt-1' />
//                   <p className='text-[15px] font-sans font-bold text-white'>Buy Now</p>
//                 </div>

//               </div>

//               </a>
//               <div className='w-[95%] flex justify-center h-[40%]'>
//                 <p className='text-[10px] font-sans ml-4.5 text-gray-300'>Opens Telegram with our admin. Your message with this account is ready to send.</p>

//               </div>

//             </div>

//           </div>

//         </div>

//       </div>

//       <Footer/>      
//     </div>
//   )
// }

// export default DetailAcc

import React from 'react'
import Navbar from '../MLBB/components/Navbar'
import Footer from '../MLBB/components/Footer'
import { picacc } from '../data/picacc'
import { FaArrowLeft, FaTelegramPlane } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const specs = [
  { label: 'Rank', value: '58' },
  { label: 'Heroes', value: '108' },
  { label: 'Skins', value: '154' },
  { label: 'Win rate', value: 'Kak' },
]

const DetailAcc = () => {
  return (
    <div>
      <Navbar />

      <div className="w-full flex justify-center mt-24 sm:mt-28">
        <div className="w-[92%] md:w-[85%] lg:w-[60%] max-w-5xl">
          {/* back */}
          <Link
            to="/gameacc"
            className="inline-flex items-center gap-1 h-[30px] hover:text-blue-400"
          >
            <FaArrowLeft className="text-[10px]" />
            <span className="text-xs">Back</span>
          </Link>

          <div className="flex flex-col md:flex-row gap-6 md:gap-8 mt-2 mb-16">
            {/* info (shows first on mobile so Buy button is visible quickly) */}
            <div className="order-1 md:order-2 w-full md:w-1/2 h-fit md:sticky md:top-24 md:self-start">
              <h1 className="text-xl sm:text-2xl font-bold font-sans">Selling account</h1>
              <h2 className="text-xl sm:text-2xl font-bold font-sans text-blue-900 mt-1">$0.01</h2>

              <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-10 gap-y-2 text-[15px] font-sans text-gray-400 w-fit">
                {specs.map((s) => (
                  <React.Fragment key={s.label}>
                    <dt>{s.label}</dt>
                    <dd>{s.value}</dd>
                  </React.Fragment>
                ))}
                <dt className="text-green-400">100% Safe</dt>
              </dl>

              {/* btn */}
              <div className="w-full max-w-[350px] mt-5 rounded-2xl bg-blue-900 p-3">
                <a
                  href="https://t.me/sannreachsey1027"
                  className="flex items-center justify-center gap-2 h-[40px] rounded-xl bg-blue-500 hover:bg-blue-400"
                >
                  <FaTelegramPlane className="text-white" />
                  <span className="text-[15px] font-sans font-bold text-white">Buy Now</span>
                </a>
                <p className="text-[10px] font-sans text-gray-300 mt-2 px-1">
                  Opens Telegram with our admin. Your message with this account is ready to send.
                </p>
              </div>
            </div>

            {/* pictures */}
            <div className="order-2 md:order-1 w-full md:w-1/2 flex flex-col gap-3">
              {picacc.map((item, index) => (
                <div key={item.id ?? index} className="w-full aspect-[5/3] rounded-2xl overflow-hidden">
                  <img className="w-full h-full object-cover" src={item.img} alt="" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default DetailAcc
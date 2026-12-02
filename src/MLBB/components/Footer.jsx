
// import logo from '../assets/logo.png'
// import { FaFacebookF, FaTelegramPlane } from 'react-icons/fa'

// export default function Footer() {
//   return (
//     <footer className="w-full bg-white border-gray-100 shadow-xs border font-sans text-gray-900 dark:bg-slate-900 dark:text-slate-100">
//       <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 pb-14 pt-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">

//         {/* Brand */}
//         <div className="sm:col-span-2 lg:col-span-1">
//           <img
//             src={logo}
//             alt="SN Topup"
//             className="mb-4 h-20 w-[72px] object-contain lg:ml-9"
//           />

//           <p className="mb-7 text-[17px] text-gray-600 dark:text-slate-300">
//             SN topup, the best fastest topup platform 🚀
//           </p>

//           <div className="flex flex-wrap gap-x-6 gap-y-3 text-[17px] text-gray-600 dark:text-slate-300">
//             <span className="inline-flex items-center gap-2.5">
//               <i className="h-2.5 w-2.5 rounded-full bg-green-500" />
//               24/7 Customer Support
//             </span>

//             <span className="inline-flex items-center gap-2.5">
//               <i className="h-2.5 w-2.5 rounded-full bg-blue-500" />
//               Instant Delivery
//             </span>
//           </div>

//           {/* Social Media */}
//           <div className="mt-7">
//             <h3 className="mb-4 text-lg font-bold">
//               Follow Us
//             </h3>

//             <div className="flex items-center gap-4">

//               {/* Facebook */}
//               <a
//                 href="https://www.facebook.com/fernandes8282"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white text-xl transition hover:bg-blue-700 hover:-translate-y-1"
//               >
//                 <FaFacebookF />
//               </a>

//               {/* Telegram */}
//               <a
//                 href="@sannreachsey1027"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-500 text-white text-xl transition hover:bg-sky-600 hover:-translate-y-1"
//               >
//                 <FaTelegramPlane />
//               </a>

//             </div>
//           </div>
//         </div>

//       </div>
//     </footer>
//   )
// }



import logo from '../assets/logo.png'
import { FaFacebookF, FaTelegramPlane } from 'react-icons/fa'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="w-full bg-white shadow-xs font-sans text-black">
      <div className='w-full h-[30px] flex justify-center items-center'>
        <div className='w-[90%] h-full '>
          <hr className="mt-10 text-gray-200"/>
        </div>

      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:grid-cols-2">

        {/* Left Side - Brand */}
        <div>
          {/* <Link to="/" >  */}
          <a href="/"className="mb-8 inline-block lg:ml-9">
          <img src={logo} alt="SN Topup" className="h-20 w-[72px] object-contain"/>
          </a>
           
          {/* </Link> */}
          

          <p className="mb-7 text-[17px] text-black">
            SN topup, the best fastest topup platform 🚀
          </p>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-[17px] text-black">

            <span className="inline-flex items-center gap-2.5">
              <i className="h-2.5 w-2.5 rounded-full bg-black" />
              24/7 Customer Support
            </span>

            <span className="inline-flex items-center gap-2.5">
              <i className="h-2.5 w-2.5 rounded-full bg-black" />
              Instant Delivery
            </span>

          </div>
        </div>

        {/* Right Side - Social Media */}
        <div className="flex flex-col md:items-end">

          <h3 className="mb-6 text-xl font-bold font-sans text-black">
            Contact Us
          </h3>

          <div className="flex items-center gap-5">

            <a href="https://www.facebook.com/fernandes8282" target="_blank" rel="noopener noreferrer" className="flex h-12 w-12 items-center justify-center rounded-full border border-black text-black text-xl transition duration-300 hover:bg-black hover:text-white">
              <FaFacebookF />
            </a>

            <a href="https://t.me/sannreachsey1027" target="_blank" rel="noopener noreferrer" className="flex h-12 w-12 items-center justify-center rounded-full border border-black text-black text-xl transition duration-300 hover:bg-black hover:text-white">
              <FaTelegramPlane />
            </a>

          </div>

          <p className="mt-5 text-sm text-black">
            Connect with us for support and updates.
          </p>

        </div>

      </div>

    </footer>
  )
}

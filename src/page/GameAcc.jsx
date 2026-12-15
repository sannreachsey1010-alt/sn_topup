// import React from 'react'
// import Navbar from '../MLBB/components/Navbar'
// import Footer from '../MLBB/components/Footer'
// import { accgame } from '../data/acc' 
// import { Link } from 'react-router-dom'

// const GameAcc = () => {
//   return (
//     <div>
//         <Navbar/>
//         <div className='w-full h-auto flex justify-center mt-28 mb-70'>
//             <div className='w-[82%] h-auto'>
//             {/* title */}
//             <div className='w-full h-[50px] flex items-center'>
//                 <h1 className='text-2xl font-bold font-sans'>MLBB Account Store</h1>
//             </div>
//             {/* filter */}
//             <div className='w-full h-[60px] mb-10'>

//             </div>
//             {/* card acc */}
//             <div className='w-[82%] h-auto flex gap-5 '>
//             {accgame.map((item) => (
//               <Link to="/detailacc" key={item.id} className="w-[250px] h-[200px] flex flex-col overflow-hidden rounded-2xl bg-gray-100 shadow-sm border border-transparent hover:border-blue-400 transition-all duration-300 ease-in-out">
//                 {/* image */}
//                 <div className="h-[60%] w-full">
//                   <img className="w-full h-full object-cover" src={item.img} alt={`Account with hero ${item.hero} and ${item.skins} skins`}/>
//                 </div>
//                 {/* info */}
//                 <div className="flex-1 flex flex-col justify-center gap-0.5 px-2">
//                   <h3 className="text-xs font-bold text-gray-900">Selling account</h3>
//                   <p className="text-[10px] text-gray-400">
//                     <span>Hero {item.hero}</span>
//                     <span className="mx-1">·</span>
//                     <span>Skins {item.skins}</span>
//                   </p>
//                   <p className="text-xs font-bold text-gray-700">{item.price}$</p>
//                 </div>
//               </Link>
//             ))}

//             </div>

//             </div>


//         </div>
//         <Footer/>
//     </div>
//   )
// }

// export default GameAcc


import React from 'react'
import Navbar from '../MLBB/components/Navbar'
import Footer from '../MLBB/components/Footer'
import { accgame } from '../data/acc'
import { Link } from 'react-router-dom'

const GameAcc = () => {
  return (
    <div>
      <Navbar />
      <div className="w-full flex justify-center mt-24 sm:mt-28 mb-16 sm:mb-24">
        <div className="w-[92%] max-w-6xl">
          {/* title */}
          <div className="w-full min-h-[50px] flex items-center">
            <h1 className="text-xl sm:text-2xl font-bold font-sans">MLBB Account Store</h1>
          </div>

          {/* filter */}
          <div className="w-full min-h-[40px] sm:min-h-[60px] mb-6 sm:mb-10"></div>

          {/* card acc */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {accgame.map((item) => (
              <Link
                to="/detailacc"
                key={item.id}
                className="w-full flex flex-col overflow-hidden rounded-2xl bg-gray-100 shadow-sm border border-transparent hover:border-blue-400 transition-all duration-300 ease-in-out"
              >
                {/* image */}
                <div className="w-full aspect-[4/3]">
                  <img
                    className="w-full h-full object-cover"
                    src={item.img}
                    alt={`Account with hero ${item.hero} and ${item.skins} skins`}
                  />
                </div>
                {/* info */}
                <div className="flex flex-col gap-0.5 p-2 sm:p-3">
                  <h3 className="text-xs sm:text-sm font-bold text-gray-900">Selling account</h3>
                  <p className="text-[10px] sm:text-xs text-gray-400">
                    <span>Hero {item.hero}</span>
                    <span className="mx-1">·</span>
                    <span>Skins {item.skins}</span>
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-gray-700">{item.price}$</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default GameAcc
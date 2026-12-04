import React from 'react'
import Navbar from '../MLBB/components/Navbar'
import Footer from '../MLBB/components/Footer'
import { accgame } from '../data/acc' 
import { Link } from 'react-router-dom'

const GameAcc = () => {
  return (
    <div>
        <Navbar/>
        <div className='w-full h-auto flex justify-center mt-28 mb-70'>
            <div className='w-[82%] h-auto'>
            {/* title */}
            <div className='w-full h-[50px] flex items-center'>
                <h1 className='text-2xl font-bold font-sans'>MLBB Account Store</h1>
            </div>
            {/* filter */}
            <div className='w-full h-[60px] mb-10'>

            </div>
            {/* card acc */}
            <div className='w-[82%] h-auto flex gap-5 '>
            {accgame.map((item) => (
              <Link to="/detailacc" key={item.id} className="w-[250px] h-[200px] flex flex-col overflow-hidden rounded-2xl bg-gray-100 shadow-sm border border-transparent hover:border-blue-400 transition-all duration-300 ease-in-out">
                {/* image */}
                <div className="h-[60%] w-full">
                  <img className="w-full h-full object-cover" src={item.img} alt={`Account with hero ${item.hero} and ${item.skins} skins`}/>
                </div>
                {/* info */}
                <div className="flex-1 flex flex-col justify-center gap-0.5 px-2">
                  <h3 className="text-xs font-bold text-gray-900">Selling account</h3>
                  <p className="text-[10px] text-gray-400">
                    <span>Hero {item.hero}</span>
                    <span className="mx-1">·</span>
                    <span>Skins {item.skins}</span>
                  </p>
                  <p className="text-xs font-bold text-gray-700">{item.price}$</p>
                </div>
              </Link>
            ))}

            </div>

            </div>


        </div>
        <Footer/>
    </div>
  )
}

export default GameAcc
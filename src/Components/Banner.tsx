import React from 'react'

function Banner() {
  return (
<div
        className="w-full h-[448px] bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url('https://wallpaperaccess.com/full/2703652.png')",
        }}
      >
        <div className="absolute inset-0 bg-[#111]/40"></div>
        {/* Content on top of image */}
        <div className="relative z-10 flex flex-col h-full text-center text-white">
          <h1 className="text-4xl font-bold flex px-4 mt-40">Money Heist</h1>
          <div className='space-x-2 flex px-4'>
            <div className="mt-4 px-4 py-2 rounded-md border-none text-white bg-[rgba(51,51,51,.5)] hover:bg-[#e6e6e6] hover:text-black">
            Play
          </div>
          <div className="mt-4 px-4 py-2 rounded-md border-none text-white bg-[rgba(51,51,51,.5)] hover:bg-[#e6e6e6] hover:text-black">
            My list
          </div>
          </div>
          <div className='px-4 mt-4 text-start'>
            <p>This is a simple description for the money heist movie which is also known as La Casa De Papel.This is a simple description for the money heist movie which is also known as La Casa De Papel.This is a simple description for the money heist movie which is also known as La Casa De Papel.This is a simple description for the money heist movie which is also known as La Casa De Papel.This is a simple description for the money heist movie which is also known as La Casa De Papel.</p>
          </div>
          <div className='h-28'style={{
          backgroundImage: "linear-gradient(180deg,transparent,rgba(37,37,37,.61), #111)"
        }}></div>
        </div>
      </div>
  )
}

export default Banner

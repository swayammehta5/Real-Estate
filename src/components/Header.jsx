import React from 'react'
import Navbar from './Navbar.jsx'
import bgImage from '../assets/bg-header1.jpg'
const Header = () => {
  return (
    <div className='min-h-screen mb-4 bg-cover bg-center flex items-center w-full-hidden' style={{backgroundImage: "url(" + bgImage + ")"}} id='Header'>
      <Navbar/>
      <div className='container text-center mx-auto py-4 px-6 md:px-20 lg:px-32 text-white'>
        <h2 className='text-5xl sm:text-6xl md:text-[82px] inline-block max-w-3xl font-semibold pt-20'>
          Explore homes thatfit your style and budget.
        </h2>
        <div className='space-x-6 mt-16'>
          <a href="#Projects" className="border border-white px-8 py-3 rounded-xl">Projects</a>
          <a href="#Contacts" className=" bg-blue-500 border border-blue-700 px-8 py-3 rounded-xl">Contacts</a>
        </div>
      </div>
    </div>
  )
}
export default Header

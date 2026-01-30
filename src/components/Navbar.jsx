import React, { use, useEffect, useState } from "react";
import menuicon from "../assets/menuicon.jpg";
import crossicon from "../assets/crossicon.png";
const Navbar = () => {
  const [showMobileMenu,setShowMobileMenu]=useState(false);
  useEffect(()=>{
    if(showMobileMenu){
      document.body.style.overflow='hidden';
    }else{
      document.body.style.overflow='auto';
    }
    return()=>{
      document.body.style.overflow='auto';
    }
  },[showMobileMenu])
  return (
    <div className="absolute top-0 left-0 w-full z-20">
      <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32">
        <h1 className="text-white text-xl font-bold">RealEstate</h1>
        <ul className="hidden md:flex gap-7 text-white">
          <a href="#Header" className="hover:text-gray-300">Home</a>
          <a href="#About" className="hover:text-gray-300">About</a>
          <a href="#Projects" className="hover:text-gray-300">Projects</a>
          <a href="#Testimonials" className="hover:text-gray-300">Testimonials</a>
        </ul>

        <button className="bg-white hover:bg-white-600 px-8 py-3 rounded-full">
          Sign up
        </button>
        <img onClick={()=>setShowMobileMenu(true)} src={menuicon}  className="md:hidden w-7 cursor-pointer" alt="" />
      </div>
      {/* Mobile Menu */}
      <div className={`md:hidden ${showMobileMenu ? 'fixed w-full':'h-0 w-0'}fixed w-full right-0 top-0 bottom-0 overflow-hidden bg-white transition-all`}>
        <div className="flex justify-end p-6 cursor-pointer">
          <img onClick={()=>setShowMobileMenu(false)} src={crossicon} className="w-6" alt="" />
        </div>
        <ul className="flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium">
          <a onClick={()=>setShowMobileMenu(false)} href="#Header" className="px-4 py2 rounded-full inline-block">Home</a>
          <a onClick={()=>setShowMobileMenu(false)} href="#About" className="px-4 py2 rounded-full inline-block">About</a>
          <a onClick={()=>setShowMobileMenu(false)} href="#Projects" className="px-4 py2 rounded-full inline-block">Projects</a>
          <a onClick={()=>setShowMobileMenu(false)} href="#Testimonials" className="px-4 py2 rounded-full inline-block">Testimonails</a>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;

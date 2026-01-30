import React from 'react'
import flat from '../assets/flat.jpg'
const About = () => {
  return (
    <div className='flex flex-col items-center justify-center container mx-auto p-14 md:px-20 lg:px-32 w-full  overflow-hidden' id='About'>
      <h1 className='text-3xl sm:text-4xl font-bold mb-2'> About Our Brand</h1>
      <p className='text-gray-600 max-w-80 text-center mb-8'>Our brand is dedicated to providing exceptional real estate services with integrity, professionalism, and a commitment to client satisfaction.</p>
      <div className='flex flex-col md:flex-row items-center md:items-start md:gap-20'>
        <img src={flat} alt=""
         className=' rounded-l-4xl  w-full sm:w-1/2'/>
         <div className='flex flex-col items-center md:items-start mt-10 text-gray-600'>
          <div className='grid grid-cols-2 gap-5 md:gap-10 w-full 2xl pr-28'>
            <div>
              <p className='text-4xl font-medium text-gray-800'>10+</p>
              <p>Years of Experience</p>
            </div>
            <div>
              <p className='text-4xl font-medium text-gray-800'>15+</p>
              <p >Projects Completed</p>
            </div>
            <div>
              <p className='text-4xl font-medium text-gray-800'>20+</p>
              <p >Mn. Sq. Ft. Delivered</p>
            </div>
            <div>
              <p className='text-4xl font-medium text-gray-800'>22+</p>
              <p >Ongoing Projects</p>
            </div>
          </div>
         </div>
      </div>
          <p className='mt-8 text-gray-600'>We are committed to delivering excellence in every project we undertake.</p>
          <button className='bg-blue-600 text-amber-100 px-8 py-2 rounded mt-4'>Learn more</button>
    </div>
  )
}

export default About

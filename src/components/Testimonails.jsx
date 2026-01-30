import React from 'react'
import { TestimonialsData } from './TestimonialsData'
const Testimonails = () => {
  return (
    <div className='container mx-auto py-10 lg:px-32 w-full overflow-hidden' id='Testimonials'>
      <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>Customer Testimonials</h1>
      <p className='text-center text-gray-500 mb-12 max-w-80 mx-auto '>Here are some testimonials from our satisfied customers.</p>
      <div className='flex flex-wrap justify-center gap-8 mb-18'>
        {TestimonialsData.map((Testimonial,index)=>(
            <div key ={index} className='max-w-[340px] border shadow-lg rounded px-8 py-12 text-center'>
                <img className='w-30 h-20  mx-auto mb-4' src={Testimonial.image} alt={Testimonial.name} />
                <h2 className='text-xl text-gray-700  font-bold  m-2'>{Testimonial.name}</h2>
                <p >{Testimonial.feedback}</p>
                <p className='text-sm text-blue-500 mt-3'>{Testimonial.location}</p>
            </div>
        ))}
      </div>
    </div>
  )
}

export default Testimonails

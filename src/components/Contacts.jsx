import React from 'react'

const Contacts = () => {
  return (
    <div className='text-center p-6 py-20 lg:px-32 w-full overflow-hidden' id="Contacts">
        <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>Contacts With Us </h1>
        <p className='text-center text-gray-500 mb-12 max-w-80 mx-auto'>We're here to help you find your perfect home. Reach out to us anytime!</p>
        <form className='max-w-2xl mx-auto text-gray-600 pt-8'>
            <div className='flex flex-wrap'>
                <div className='w-full md:w-1/2 text-left'>Your Name</div>
                <input className='w-full border border-gray-400 rounded py-3 px-4 mt-2' type="text" name='Name' placeholder='Your name' required/>
            </div>
            <div>
                <div className='w-full md:w-1/2 text-left md:pl-4'>Your Email</div>
                <input className='w-full border border-gray-400 rounded py-3 px-4 mt-2' type="email" name='Email' placeholder='Your email' required/>
            </div>
            <div>Message <textarea className='w-full border border-gray-400 rounded py-3 px-4 mt-2' name="Message" rows="5" placeholder='Your message' required></textarea></div>
            <div>
                <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded mt-4' type='submit'>Send Message</button>
            </div>
        </form>


      
    </div>
  )
}

export default Contacts
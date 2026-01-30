import React,{useEffect, useState} from 'react'
import larrow from '../assets/larrow.png'
import rightarrow from '../assets/rightarrow.png'
import { ProjectsData } from './ProjectsData.js'
const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(1);
  useEffect(()=>{
    const updateCardsToShow=()=>{
      if(window.innerWidth >=1024){
        setCardsToShow(4);
      } else if(window.innerWidth >=768){
        setCardsToShow(3);
      } else {
        setCardsToShow(1);
      };
    }
    updateCardsToShow();
    window.addEventListener('resize', updateCardsToShow);
    return () => {
      window.removeEventListener('resize', updateCardsToShow);
    }
  },[])
  const nextProject=()=>{
    setCurrentIndex((prevIndex)=>(prevIndex +1)% ProjectsData.length);
  }
    const PrevProject=()=>{
    setCurrentIndex((prevIndex)=>(prevIndex -1 + ProjectsData.length)% ProjectsData.length);
  }


  return (
    <div className='container mx-auto py-4 pt-20 px-6 md:px-20
    lg:px-32 my-20 w-full overflow-hidden' id='Projects'>
      <h1 className='text-center sm:text-4xl text-3xl font-bold mb-4 text-gray-800'>Projects Completed</h1>
      <p className='text-center text-gray-600 mb-8 max-w-80 mx-auto'>Crafting exceptional real estate experiences with attention to detail and client satisfaction.</p>
      {/* slider buttons */}
      <div className='flex justify-center mb-8'>
        <button onClick={PrevProject} className='p-3 bg-gray-200 rounded mr-2'>
        <img src={larrow} alt="Previous" className='w-5 h-5 object-contain' />
        </button>

        <button onClick={nextProject} className='p-3 bg-gray-200 rounded mr-2'>
        <img src={rightarrow} alt="Next" className='w-5 h-5 object-contain' />
        </button>
      </div>
      {/* project slider */}
      <div className='overflow-hidden'>
        <div className='flex gap-8 transition-transform duration-500 ease-in-out' 
         style={{transform: `translateX(-${currentIndex * 25}%)`}}>
            {ProjectsData.map((project,index)=>(
                <div key={index} className='relative flex shrink-0 w-full sm:w-[25%]' >
                    <img src={project.image} alt={project.title} className='w-full h-auto mb-14'/>
                    <div className='absolute left-0 right-0 bottom-5 flex justify-center'>
                        <div className='inline-block bg-white w-3/4 px-4 py-2 shadow-md'>
                            <h2 className='text-xl font-semibold text-gray-800'>{project.title}</h2>
                            <p className='text-gray-500 text-sm'>{project.location}</p>

                        </div>

                    </div>
                </div>
            ))}
        </div>
      </div>


    </div>
  )
}

export default Projects

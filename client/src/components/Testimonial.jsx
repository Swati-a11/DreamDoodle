import React from 'react'
import {testimonialsData} from '../assets/assets'
import { motion } from "motion/react"
const Testimonial = () => {
  return (
    <motion.div 
    initial={{ opacity: 0.2, y: 100 }}  
    transition={{ duration: 1 }}
    whileInView= {{ opacity: 1, y: 0 }}
    viwewport={{ once: true }}
    className= 'flex flex-col items-center justify-center my-20 py-12 md:px-28'
    >
       <h1 className='text-3xl sm:text-4xl font-semibold mb-2'>Customer Testimonial </h1>
       <p className='text-gray-500 md-12'> What Our Users Are Saying </p>
    
    <div className= 'flex flex-row gap-6 justify-center flex-wrap'>
        {testimonialsData.map((testimonial,index)=>(
            <div key={index}
             className='flex flex-col items-center bg-white shadow-md rounded-lg p-6 w-64'>
                <img src={testimonial.image} alt={testimonial.name} className='w-16 h-16 rounded-full mb-4' />
                <h3 className='text-lg font-semibold'>{testimonial.name}</h3>
                <p className='text-gray-500'>{testimonial.role}</p>
                <div className='flex items-center mt-2'>
                    {Array.from({ length: testimonial.stars }, (_, i) => (
                        <svg key={i} className='w-4 h-4 text-yellow-500' fill='currentColor' viewBox='0 0 20 20'>
                            <path d='M10 15l-5.878 3.09 1.121-6.535L1 6.545l6.545-.954L10 0l2.455 5.591L19 6.545l-4.243 4.005 1.121 6.535z' />
                        </svg>
                    ))}
                </div>
                <p className='text-gray-600 mt-4'>{testimonial.text}</p>
            </div>
        ))}

    </div>
    </motion.div>
  )
}

export default Testimonial

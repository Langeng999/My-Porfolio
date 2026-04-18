import React from 'react'
import { motion } from 'framer-motion'
import img from '../assets/for_web.jpg'

export default function AboutMe() {
  return (
    <div className='min-h-screen w-full flex items-center justify-center bg-blue-900 bg-opacity-90 py-24'>
      <div className='flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 max-w-5xl w-full px-8'>

        {/* Left - Photo */}
        <motion.img
          src={img}
          alt='About Me'
          className='w-[200px] h-[200px] md:w-[300px] md:h-[300px] rounded-2xl object-cover border-4 border-white drop-shadow-lg'
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.05 }}
        />

        {/* Right - Info */}
        <div className='flex flex-col gap-4 text-white max-w-lg text-center md:text-left items-center md:items-start'>
          <h2 className='text-2xl md:text-4xl font-bold'>The Person Behind The Code</h2>

          <div className='flex flex-col gap-2 text-gray-300 text-sm md:text-base'>
            <p>🙋‍♀️ <span className='text-white font-bold'>Name:</span> Bean Langeng</p>
            <p>🏫 <span className='text-white font-bold'>University:</span> Norton University</p>
            <p>🎓 <span className='text-white font-bold'>Major:</span> Software Development</p>
            <p>🎯 <span className='text-white font-bold'>Focused On:</span> Web Development</p>
            <p>⚡ <span className='text-white font-bold'>Currently Learning:</span> PHP & Laravel</p>
            
            <p>💡 <span className='text-white font-bold'>Fun Fact:</span> I started coding recently and already love it!</p>
          </div>

          <button
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            className='w-fit px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-full font-bold transition-all duration-300 hover:scale-105 text-white'
          >
            Contact Me 👋
          </button>

        </div>
      </div>
    </div>
  )
}
import React from 'react'
import { motion } from 'framer-motion'

const skills = [
  { name: 'HTML', percentage: 85 },
  { name: 'CSS', percentage: 80 },
  { name: 'JavaScript', percentage: 70 },
  { name: 'React', percentage: 65 },
  { name: 'Tailwind CSS', percentage: 75 },
  { name: 'UI/UX Design', percentage: 50 },
  
]

export default function Skill() {
  return (
    <div className='min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-blue-900 py-24'>
      <div className='flex flex-col items-center gap-10 max-w-3xl w-full px-8'>

        {/* Title */}
        <div className='text-center'>
          <h2 className='text-3xl md:text-4xl font-bold text-white'>My Skills</h2>
          <p className='text-gray-300 mt-2 text-sm md:text-base'>
            Technologies I've been working with
          </p>
        </div>

        {/* Progress Bars */}
        <div className='flex flex-col gap-6 w-full'>
          {skills.map((skill, index) => (
            <div key={skill.name} className='flex flex-col gap-2'>

              {/* Skill name and percentage */}
              <div className='flex justify-between text-white font-bold text-sm md:text-base'>
                <span>{skill.name}</span>
                <span>{skill.percentage}%</span>
              </div>

              {/* Progress bar background */}
              <div className='w-full bg-white/20 rounded-full h-4'>
                {/* Animated progress bar */}
                <motion.div
                  className='h-4 rounded-full bg-gradient-to-r from-blue-400 to-purple-400'
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.percentage}%` }}
                  transition={{ duration: 1, delay: index * 0.2, ease: 'easeOut' }}
                />
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  )
}
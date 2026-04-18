import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const scrollLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About Me', id: 'about' },
  { label: 'Skill', id: 'skill' },
]

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  const scrollTo = (id) => {
    const element = document.getElementById(id)
    if (element) {
      // Already on home page - just scroll
      element.scrollIntoView({ behavior: 'smooth' })
    } else {
      // On another page - go home first then scroll
      navigate('/')
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 100) // small delay to let the page load
    }
    setMenuOpen(false)
  }

  return (
    <>
      <div className='w-full h-[70px] bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-between px-4 sticky top-0 z-50 backdrop-blur-md'>

        {/* Logo */}
        <div className='flex items-center h-full text-white text-2xl font-bold p-4'>
          <h1 className='hover:scale-110 transition-all duration-300'>Portfolio</h1>
        </div>

        {/* Desktop Links */}
        <div className='hidden md:flex justify-end gap-8 mr-10 items-center text-white text-lg font-bold'>
          {scrollLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              isActive={(isActive) => (isActive ? 'underline' : '')}
              className=' hover:underline transition-all duration-300'
            >
              {link.label}
            </button>
          ))}
          <NavLink to='/contact' className='hover:underline'>
            Contact
          </NavLink>
        </div>

        {/* Hamburger - Mobile only */}
        <button
          className='md:hidden text-white text-3xl mr-4'
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

      </div>

    {/* Mobile Dropdown */}
{menuOpen && (
  <div className='md:hidden fixed top-[70px] left-0 w-full flex flex-col items-center gap-6 py-6 bg-gray-800 text-white text-lg font-bold z-50'>
    {scrollLinks.map((link) => (
      <button
        key={link.id}
        onClick={() => scrollTo(link.id)}
        className='hover:underline transition-all duration-300'
      >
        {link.label}
      </button>
    ))}
    <NavLink
      to='/contact'
      isActive={(isActive) => (isActive ? 'underline' : '')}
      className='hover:underline'
      onClick={() => setMenuOpen(false)}
    >
      Contact
    </NavLink>
  </div>
)}
    </>
  )
}
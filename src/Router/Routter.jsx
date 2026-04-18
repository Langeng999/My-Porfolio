import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../Page/Home'
// import AboutMe from '../Page/AboutMe'
// import Skill from '../Page/Skill'
import Contact from '../Page/Contact'
export default function Routter() {
  return (
    <div>
        <Routes>
            <Route path='/' element={<Home/>}/>
            {/* <Route path='/about' element={<AboutMe/>} />
            <Route path='/skill' element={<Skill />} /> */}
            <Route path='/contact' element={<Contact/>} />
        </Routes>
    </div>
  )
}

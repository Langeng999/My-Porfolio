import React from 'react'
import NavBar from '../NavBar/NavBar'
import Routter from '../Router/Routter'
import Home from '../Page/Home'
import AboutMe from '../Page/AboutMe'

export default function MainLayout() {
  return (
    <div>
      <NavBar />
      <Routter />
    </div>
  )
}

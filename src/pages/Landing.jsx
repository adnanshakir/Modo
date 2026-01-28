import Hero from '@/components/layout/section/Hero'
import Navbar from '@/components/layout/Navbar'
import React from 'react'

const Landing = () => {
  return (
    <div className='w-6xl mx-auto'>
        <Navbar/>
        <Hero/>
    </div>
  )
}

export default Landing
import Hero from '@/components/layout/section/Hero'
import Navbar from '@/components/layout/Navbar'
import React from 'react'
import Feature from '@/components/layout/section/Feature'

const Landing = () => {
  return (
    <div className='w-6xl mx-auto'>
        <Navbar/>
        <Hero/>
        <Feature/>
        
    </div>
  )
}

export default Landing
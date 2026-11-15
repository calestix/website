import { AboutUS } from '@/component/aboutus/AboutUS'
import Banner from '@/component/bannersection/Banner'
import Footer from '@/component/footer/footer'
import { Header } from '@/component/header/header'
import Solution from '@/component/solution/solution'
import Specialities from '@/component/specialities/Specialities'
import React from 'react'


function Homepage() {
  return (
    <div>
        <Header/>
        <Banner/>
        <AboutUS/>
        <Solution/>
        <Specialities/>
        <Footer/>
    </div>
  )
}

export default Homepage

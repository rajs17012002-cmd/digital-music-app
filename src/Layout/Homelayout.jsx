import React from 'react'
import Header from '../Components/Header'
import Mainpage from '../Components/Mainpage'
import Songs from '../Components/Songs'
import LatesttamilSongs from '../Components/Songscomponent/Latesttamilsongs'

import Footer from '../Components/Footer'

const Homelayout = () => {
  return (
    <div className="overflow-x-hidden w-full bg-gray-900">
        <Header/>
        <Mainpage/>
        <Songs/>
        <LatesttamilSongs/>
        <Footer/>
    </div>
  )
}

export default Homelayout
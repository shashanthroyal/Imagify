import React from 'react'
import { assets } from '../assets/assets'

function Footer() {
  return (
    <div className='flex items-center justiy-between gap-4 py-3 mt-20'>

        <img src={assets.logo} alt="" width={150}/>

        <p className='flex-1 border-l border-gray-400 pl-4 text-sm text-gray-500 max-sm:hidden'>Copyright @shashanth.royal | All right reserved.</p>

        <div className='flex gap-2.5'>
          <a href="https://www.facebook.com/shashanth.sayz"><img src={assets.facebook_icon} alt="" /></a>
          <a href="https://www.instagram.com/shashanth_royal/?hl=en"><img src={assets.instagram_icon} alt="" /></a>
          <a href="https://x.com/Shashanth_Royal"><img src={assets.twitter_icon} alt="" /></a>
        </div>
      
    </div>
  )
}

export default Footer

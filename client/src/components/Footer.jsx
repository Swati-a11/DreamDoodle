import React from 'react'
import assets from '../assets/assets'

const Footer = () => {
  return (
    <div className='flex items-center justify-between gap-4 py-3 mt-20'>
        <img src={assets.logo} alt="Logo" width={150} />
        <p className= 'flex-1 broder-1 border-gray-400 pl-4 text-sm text-gray-500 max-sm:hidden'> &copy; 2025 DreamDoodle. All rights reserved.</p>
        <div>
            <img src= {assets.facebook} alt="Facebook" className='w-6 h-6 inline mx-2 cursor-pointer' />
            <img src= {assets.instagram} alt="Instagram" className='w-6 h-6 inline mx-2 cursor-pointer' />
            <img src= {assets.twitter} alt="Twitter" className='w-6 h-6 inline mx-2 cursor-pointer' />  
        </div>

    </div>
  )
}

export default Footer

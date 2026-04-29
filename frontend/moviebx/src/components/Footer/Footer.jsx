import React from 'react'
import { FaFacebook } from 'react-icons/fa6'
import { SiInstagram } from 'react-icons/si'
import './Footer.css'
import { BsTwitterX } from 'react-icons/bs'



const Footer = () => {
  return (
    <div className='foot'>
      <div className="copyright">
        &copy; All Rights Reserved, 2026
      </div>
      <div className="what-we-do">
        This place contains the services we render in the platform.
      </div>
      <div className="social">
        <FaFacebook/>
        <SiInstagram/>
        <BsTwitterX/>
      </div>
    </div>
  )
}

export default Footer

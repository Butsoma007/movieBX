import React from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { FaSearch } from 'react-icons/fa'

const Navbar = () => {
  return (
    <>
      <div className="head">
        <img src={assets.logo} alt="" />
        <div className="search">
          <input type="text" placeholder='Search...'/>
          <FaSearch className='src'/>
        </div>
      </div>
    </>
  )
}

export default Navbar

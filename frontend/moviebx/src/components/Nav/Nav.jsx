import React from 'react'
import './Nav.css'
import { FaHome } from 'react-icons/fa'
import { BiSolidMoviePlay } from 'react-icons/bi'
import { TbMovie } from 'react-icons/tb'
import { SiAnimedotjs } from 'react-icons/si'
import { NavLink } from 'react-router-dom'
import Cat from '../Cat/Cat'




const activeStyle = {
  backgroundColor: 'rgba(255,255,0,1)',
  borderRadius: '8px',
  color: '#001',
  transition: '.3s ease-in-out',
  height: '70px',
  width: '70px',
  // borderLeft: '3px solid #ff0',
}

const inactiveStyle = {
  cursor: 'pointer',
  color: 'whitesmoke',
}

const Nav = () => {
  return (
    <div>
      <aside>
        <NavLink to='/' style={({ isActive }) => isActive ? activeStyle : inactiveStyle} >
            <Cat icon={<FaHome size={30} />} label={"Home"} />
        </NavLink>
      <NavLink to='/movie' style={({ isActive }) => isActive ? activeStyle : inactiveStyle}>
        <Cat icon={<BiSolidMoviePlay size={30} />} label={"Movie"} />
      </NavLink>
      <NavLink to='/series' style={({ isActive }) => isActive ? activeStyle : inactiveStyle}>
        <Cat icon={<TbMovie size={30} />} label={"Series"} />
      </NavLink>
      <NavLink to='/anime' style={({ isActive }) => isActive ? activeStyle : inactiveStyle}>
        <Cat icon={<SiAnimedotjs size={30} />} label={"Anime"} />
      </NavLink>
    </aside>
    </div >
  )
}

export default Nav

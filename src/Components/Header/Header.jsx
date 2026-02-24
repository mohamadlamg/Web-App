import React from 'react'
import './Header.css'
import Logo from '/m1.jpg'
import { NavLink } from 'react-router-dom'

const Header = () => {
  return (
    <div className='header' >
        <div className='navbar'>
            <div className="user">
                <div className="photo">
                    <img src={Logo} alt="" />
                </div>

                <div className="greeting">
                    <p>Bonjour,</p>
                    <h2>Hermann</h2>
                </div>
            </div>
            
            <div className="notif">
                <NavLink to='/profil'>
                    <a href="#" id='cloche'>
                        🔔
                    </a>
                </NavLink>
            </div>
        </div>
    </div>
  )
}

export default Header
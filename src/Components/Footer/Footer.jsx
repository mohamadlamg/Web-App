import React from 'react'
import './Footer.css'
import { NavLink } from 'react-router-dom'

const Footer = () => {
  return (
    <div className='footer-card'>
        <div className="footer">
            <div className="list-anchor">
                <NavLink to='/' style={({ isActive }) => ({
                color: isActive ? '#1a3a8f' : '#6c757d'
                })} >
                    <p>Accueil</p>
                </NavLink>

                <NavLink to='/locations' style={({ isActive }) => ({
                color: isActive ? '#1a3a8f' : '#6c757d'
                })} >
                   <p>Locations</p>
                </NavLink>

                <NavLink to='/wallet' style={({ isActive }) => ({
                color: isActive ? '#1a3a8f' : '#6c757d'
                })} >
                    <p>Portefeuille</p>
                </NavLink>

                <NavLink to='/profil' style={({ isActive }) => ({
                color: isActive ? '#1a3a8f' : '#6c757d'
                })} >
                    <p>Profil</p>
                </NavLink>

            </div>
        </div>
    </div>
  )
}

export default Footer
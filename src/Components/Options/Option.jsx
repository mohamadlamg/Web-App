import React from 'react'
import './Option.css'
import { NavLink } from 'react-router-dom'

const Option = () => {
  return (
    <div className='option-card'>
        <div className="option">
            <NavLink to='/locations'>
                <div className="box">
                    <div className="icon-option">
                        🚘
                    </div>
                    <p>Location</p>
                </div>
            </NavLink>

            <NavLink to='/locations'>
                <div className="box">
                    <div className="icon-option">
                        🏷️
                    </div>
                    <p>Achat</p>
                </div>
            </NavLink>

            <NavLink to='/wallet'>
                <div className="box">
                    <div className="icon-option">
                        💳
                    </div>
                    <p>Money</p>
                </div>
            </NavLink>

            <NavLink to='/profil'>
                <div className="box">
                    <div className="icon-option">
                        📄
                    </div>
                    <p>Historiques</p>
                </div>
            </NavLink>
        </div>
        
    </div>
  )
}

export default Option
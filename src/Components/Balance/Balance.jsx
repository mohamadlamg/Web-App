import React from 'react'
import './Balance.css'
import { NavLink } from 'react-router-dom'

const Balance = () => {
  return (
    <div className="balance">
        <div className='balance-card'>
            <div className="total">Solde Actuel</div>
            <div className="montant">80,000 FCFA</div>
            <NavLink to='/wallet'>
              <button>Faire un dépot</button>
            </NavLink>
        
        </div>
    </div>
  )
}

export default Balance
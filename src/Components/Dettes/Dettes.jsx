import React from 'react'
import './Dettes.css'
import { NavLink } from 'react-router-dom'

const Dettes = () => {
  return (
    <div className='dettes-card'>
        <div className="dettes">
            <div className="icon-alert">
                ❗
            </div>
            <div className="texte-dette">
                <h4>Dette en Cours</h4>
                <p>Frais de location impayés.</p>
                <p>Facturation:<span>Dimanche à 20H00</span></p>
            </div>
            <div className="montant-dette">
                -25,000 FCFA
                <NavLink to='/wallet'>
                    <button id='payer-dette'>Payer</button>
                </NavLink>
            </div>
        </div>
    </div>
  )
}

export default Dettes
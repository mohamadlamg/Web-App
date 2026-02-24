import React from 'react'
import './Portefeuille.css'

const Portefeuille = ({titre,service,num}) => {
    const signal =()=>{
        alert("Normalement le processus de paiement devrait se déclencher mais que ceci est un test, aucun appel d'API n'est effectué.")
    };
  return (
    <div className='wallet-card'>
        <div className="wallet2" onClick={signal}>
            <div className="img-money">
                <img src={titre} alt="" />
            </div>
            <div className="infos-money">
                <h5>{service}</h5>
                <p>+255 {num} ** ** ** ** </p>
            </div>
        </div>
        
    </div>
  )
}

export default Portefeuille
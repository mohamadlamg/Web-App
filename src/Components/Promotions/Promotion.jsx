import React from 'react'
import './Promotion.css'
import Hyundai from '/hyndai.jpg'

const Promotion = () => {
  return (
    <div className='promotion-card'>
        <div className="promotion">
            <div className="titre-promotion">
                <h3>Promotions</h3>
                <a href="#">
                    Voir Tout
                </a>
            </div>
        </div>

        <div className="promo-box">
            <div className="texte-reduction">
                <h4>-20% de réduction sur les locations</h4>
                <p>Offre valide à Abidjan seulement.</p>
            </div>

            <div className="img-reduction">
                <img src={Hyundai} alt="" />
            </div>
        </div>
    </div>
  )
}

export default Promotion
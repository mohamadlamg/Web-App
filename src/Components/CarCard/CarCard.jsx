import React from 'react'
import './CarCard.css'
import Hyundai from '/hyndai.jpg'
const CarCard = () => {
  return (
    <div className='carcard-card'>
        <div className="carcard">

            <div className="img-car">
                <img src={Hyundai} alt="" />
            </div>

            <div className="nom-voiture">
                <h4>Hyndai Santa Fe</h4>
            </div>

            <div className="caracteristiques">
                <p>Essence</p>
                <p>Boîte Auto</p>
                <p>Vitesse Max:140 Km/h</p>
                <p>5 places</p>
            </div>

            <div className="actions">
                <div className="location-button">
                    <button>
                        Location <br />
                        <span>40,000 FCFA/semaine</span>
                    </button>
                </div>

                <div className="achat-button">
                    <button>
                        Achat <br />
                        <span>17,000 000 FCFA</span>
                    </button>
                </div>
            </div>
                
        </div>
        
    </div>
  )
}

export default CarCard
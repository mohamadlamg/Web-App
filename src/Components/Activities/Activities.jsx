import React from 'react'
import './Activities.css'

const Activities = () => {
  return (
    <div className='activites-card'>
        <div className="activities">
            <div className="titre-activity">
                <h2>
                    Historiques Récentes
                </h2>
            </div>
            <div className="card-history">
                <div className="icon-history">
                    🚘
                </div>
                <div className="text-history">
                    <div className="text">
                        <h5>Toyota Corolla</h5>
                        <p>2 jours de location</p>
                    </div>
                    <div className="prix-history">
                        <h4>-25,000 FCFA</h4>
                    </div>
                </div>
            </div>

            <div className="card-history">
                <div className="icon-history">
                    🚘
                </div>
                <div className="text-history">
                    <div className="text">
                        <h5>Nissan TX-R</h5>
                        <p>4 jours de location</p>
                    </div>
                    <div className="prix-history">
                        <h4>-50,000 FCFA</h4>
                    </div>
                </div>
            </div>

            <div className="card-history">
                <div className="icon-history">
                    🚘
                </div>
                <div className="text-history">
                    <div className="text">
                        <h5>Honda CR-V</h5>
                        <p>Réparation et vidange</p>
                    </div>
                    <div className="prix-history">
                        <h4>-20,000 FCFA</h4>
                    </div>
                </div>
            </div>

            <div className="card-history">
                <div className="icon-history">
                    💳
                </div>
                <div className="text-history">
                    <div className="text">
                        <h5>Dépot</h5>
                        <p>Récharge sur votre compte</p>
                    </div>
                    <div className="prix-history">
                        <h4>250,000 FCFA</h4>
                    </div>
                </div>
            </div>

        </div>
    </div>
  )
}

export default Activities
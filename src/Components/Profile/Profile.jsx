import React from 'react'
import './Profile.css'
import User from '/m1.jpg'

const Profile = () => {
  return (
    <div className='profile-card'>
      <div className="profile">
        <div className="img-profile">
          <img src={User} alt="" />
        </div>
        <div className="client-info">
          <h3>
            M. Hermann
          </h3>
          <div className="block">
            <p>1  <br />Voiture en cours de location</p>
            <p className='en-cours'>2 <br />dettes en cours</p>
          </div>
          <div className="historic">
            <div className="icone">
              📄
            </div>

            <div className="texte-historic">
              <h3>Tous les historiques</h3>
            </div>
          </div>

          <div className="historic-dette">
            <div className="icone">
              ❗
            </div>

            <div className="texte-historic">
              <h3>Toutes les dettes</h3>
            </div>
          </div>
        </div>
      </div>
      
    </div>
  )
}

export default Profile
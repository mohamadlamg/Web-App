import React from 'react'
import Footer from '../../Components/Footer/Footer'
import Profile from '../../Components/Profile/Profile'

const Profil = () => {
  return (
    <div className='profil-card'>
      <div className="profil">
        <div className="profil-element">
          <Profile />
        </div>
        <div className="footer-block">
          <Footer />
        </div>
      </div>
      
    </div>
  )
}

export default Profil
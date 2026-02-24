import React from 'react'
import Footer from '../../Components/Footer/Footer'
import Portefeuille from '../../Components/Portefeuille/Portefeuille'
import './Wallet.css'
import OM from '/OM.jpg'
import MTN from '/MTN.jpg'
import Wave from '/Wave.jpg'
import Moov from '/Moov.png'

const Wallet = () => {
  return (
    <div className='wallet-card'>
      <div className="wallet">
        <div className="portefeuille">
          <Portefeuille titre={OM} service="Orange Money" num="07" />
          <Portefeuille titre={MTN} service="MTN Money" num="05" />
          <Portefeuille titre={Moov} service="Moov Money" num="01" />
          <Portefeuille titre={Wave} service="Wave" num="07" />

        </div>
        <div className="footer-block">
          <Footer />
        </div>
      </div>
      
    </div>
  )
}

export default Wallet
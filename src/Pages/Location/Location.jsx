import React from 'react'
import Footer from '../../Components/Footer/Footer'
import CarCard from '../../Components/CarCard/CarCard'
import './Location.css'

const Location = () => {
  return (
    <div className='location'>
      <div className="carcard">
        <CarCard />
        <CarCard />
        <CarCard />
        <CarCard />
        <Footer />
      </div>
      
      
      
    </div>
  )
}

export default Location
import React from 'react'
import Header from '../../Components/Header/Header'
import Activities from '../../Components/Activities/Activities'
import Dettes from '../../Components/Dettes/Dettes'
import Balance from '../../Components/Balance/Balance'
import Option from '../../Components/Options/Option'
import Promotion from '../../Components/Promotions/Promotion'
import Footer from '../../Components/Footer/Footer'

const Home = () => {
  return (
    <div>
        <Header />
        <Balance />
        <Dettes />
        <Option />
        <Promotion />
        <Activities />
        <Footer />
    </div>
  )
}

export default Home
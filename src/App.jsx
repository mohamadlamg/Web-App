import './App.css'
import {BrowserRouter,Route,Routes} from 'react-router-dom';
import Home from './Pages/Home/Home';
import Location from './Pages/Location/Location';
import Wallet from './Pages/Wallet/Wallet';
import Profil from './Pages/Profil/Profil';


function App() {
  
  return(<>
   
   
   <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/locations' element={<Location />}/>
      <Route path='/wallet' element={<Wallet />}/>
      <Route path='/profil' element={<Profil />}/>
    </Routes>
   </BrowserRouter>
  </>);
}

export default App

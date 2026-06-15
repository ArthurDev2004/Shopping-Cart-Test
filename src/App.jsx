import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import NavBar from './components/NavBar'
import ProductCard from './components/ProductCard'
import { Outlet } from 'react-router'

function App() {
  
  // will keep the state of the cart in the app, so the navbar can always have it as well as the setter functions being able to update it 
  const [cartCount, setCartCount] = useState(0); // will start off with 0 items in the cart


  return (
    <>
      <NavBar cartCount={cartCount}/>
      <Outlet context={[cartCount, setCartCount]}/>
    </>
  ); 
}

export default App

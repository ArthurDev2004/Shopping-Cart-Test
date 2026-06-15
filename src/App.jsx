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
  const [cartItems, setCartItems] = useState([]); // will add the items which have been added to the cart (object representing title, and then the quantity being added), can probably get rid of the cart items state
  const [items, setItems] = useState([]); 


  let count; 

  // this will be used to derive the cart items from the cart items state 
  if (cartItems.length === 0)
  {
    count = 0;
  }
  else 
  {
    count = cartItems.reduce((accumulator, item) => {
        return accumulator + item.quantity; 
      }, 0); 
  }

  return (
    <>
      <NavBar cartCount={count}/>
      <Outlet context={[cartCount, setCartCount, cartItems, setCartItems, items, setItems]}/>
    </>
  ); 
}

export default App

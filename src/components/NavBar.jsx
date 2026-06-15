import { NavLink } from "react-router"
import { ShoppingCart } from "lucide-react"


export default function NavBar({cartCount}){

    // define the class names in a string based on if the link is on active page or not 
    const activePage = "text-blue-800 underline px-11 flex flex-row gap-2 hover:text-black"; 

    return (
        <nav className="flex flex-row items-center justify-center gap-x-20 text-base py-3.5">
            <NavLink to="/" className={({isActive}) => isActive ? activePage : "px-11"}>Home</NavLink>
            <NavLink to="shop" className={({isActive}) => isActive ? activePage : "px-11"}>Shop</NavLink>
            <NavLink to="cart" className={({isActive}) => isActive ? activePage : "px-11 flex flex-row gap-2"}><ShoppingCart /><span className={(cartCount === 0) ? "" : "text-red-700"}>{cartCount}</span></NavLink>
        </nav>
    ); 

}
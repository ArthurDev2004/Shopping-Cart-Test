import { NavLink } from "react-router"
import { ShoppingCart } from "lucide-react"


export default function NavBar(){

    // define the class names in a string based on if the link is on active page or not 
    const activePage = "bg-blue-500 text-white px-11 flex flex-row gap-2"; 

    return (
        <nav className="flex flex-row items-center justify-center gap-x-20 text-base">
            <NavLink to="/" className={({isActive}) => isActive ? activePage : "px-11"}>Home</NavLink>
            <NavLink to="/" className={({isActive}) => isActive ? activePage : "px-11"}>Shop</NavLink>
            <NavLink to="/" className={({isActive}) => isActive ? activePage : "px-11 flex flex-row gap-2"}><ShoppingCart /><span>{0}</span></NavLink>
        </nav>
    ); 

}
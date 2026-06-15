import { ShoppingCart } from "lucide-react";

export default function RemoveFromCart({cartCount, setCartCount, productCount, setProductCount, cartItems, setCartItems, title}){


    // will remove the item from the cart, and update the cart count that is being displayed 
     const handleRemoveFromCart = () => {

        
        const updatedCart = cartItems.filter((item) => {
            return item.productTitle !== title;  
        }); 

        setCartItems([...updatedCart]); // will update the cart state

      
        
    }


    return (
        <button onClick={handleRemoveFromCart} className="flex gap-2 p-3 bg-blue-800 rounded-xl text-white items-center justify-center cursor-pointer">Remove From Cart <ShoppingCart/></button>
    );
}
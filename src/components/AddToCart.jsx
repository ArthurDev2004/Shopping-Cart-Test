import { ShoppingCart } from "lucide-react";

// will be the add to cart button
export default function AddToCart({cartCount, setCartCount, productCount}){

    const handleAddtoCart = () => {

        // updates the cart amount to be the current cart amount and the count for this product
        setCartCount(cartCount + productCount); // 
        
    }

    return (
        <button onClick={handleAddtoCart} className="flex gap-2 p-3 bg-blue-800 rounded-xl text-white items-center justify-center cursor-pointer">Add To Cart <ShoppingCart/></button>
    )


}
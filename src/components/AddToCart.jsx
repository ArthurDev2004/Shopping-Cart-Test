import { ShoppingCart } from "lucide-react";

// will be the add to cart button
export default function AddToCart({id, cartCount, setCartCount, productCount, setProductCount, cartItems, setCartItems, title, setItems, items}){

    const handleAddtoCart = () => {

        // create a new object for that specific item 
        const newItem = {
            productTitle: title,
            quantity: productCount
        }

        // check if item is already in the cart, then only modify the quantity

        const itemInCart = cartItems.some((item) => {return item.productTitle === title}); // will return a boolean value, true if there is such an element in the array, false if not

        // the item already exists in the cart 
        if (itemInCart === true){

            const newCart = cartItems.map((item) => {

                if (item.productTitle === title) // if the title is the same, then just update quantity
                {
                    return {
                        ...item,
                        quantity: item.quantity + productCount
                    }
                }
                else{ // if title is not the same, then can just keep as is 
                    return {...item}
                }

            });

            setCartItems([...newCart]); 


        }
        else { // item does not exist in the cart, so can add the new item to the cart 

            setCartItems([...cartItems, newItem]); 

        }
       

        setProductCount(0); 
        
    }

    return (
        <button onClick={handleAddtoCart} className="flex gap-2 p-3 hover:bg-white hover:text-blue-800 bg-blue-800 rounded-xl text-white items-center justify-center cursor-pointer">Add To Cart <ShoppingCart/></button>
    )


}
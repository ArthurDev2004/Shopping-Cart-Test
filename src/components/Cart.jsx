import { useOutletContext } from "react-router"
import CartSummary from "./CartSummary";
import CartItem from "./CartItem";

export default function Cart(){

    const [cartCount, setCartCount, cartItems, setCartItems, items, setItems] = useOutletContext();

    return (
        <div className="grid grid-cols-4 gap-4 m-2">
            <main className="col-span-3 row-auto grid grid-cols-2 gap-4 auto-rows-fr">
                {cartItems.map((item) => {
                    return <CartItem title={item.title} imageUrl="" cartItems={cartItems} setCartItems={setCartItems}/>
                })}
            </main>
            <CartSummary className="col-span-1" cartItems={cartItems}/>
        </div>
    )


}
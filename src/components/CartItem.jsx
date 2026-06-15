import { useState } from "react";
import ProductImage from "./ProductImage";
import ProductQuantity from "./ProductQuantity";
import ProductTitle from "./ProductTitle";
import RemoveFromCart from "./RemoveFromCart";
import AddToCart from "./AddToCart";

// will be the item that user will see when on the cart page
export default function CartItem({title, imageUrl, cartCount, setCartCount, cartItems, setCartItems, itemQuantity = 0}){

    const [productCount, setProductCount] = useState(itemQuantity); // will be used to keep track of the product count, and whatever should be added or subtracted from the cart total

    return (
        <article className="bg-cyan-500 flex flex-row justify-center items-center rounded-2xl p-4">
            <ProductImage imageUrl={imageUrl}/>
            <div>
                <ProductTitle title={title}/>
                <ProductQuantity productCount={productCount} setProductCount={setProductCount}/>
                <RemoveFromCart cartCount={cartCount} setCartCount={setCartCount} productCount={productCount} setProductCount={setProductCount} cartItems={cartItems} setCartItems={setCartItems} title={title}/>
            </div>
        </article>
    );

}
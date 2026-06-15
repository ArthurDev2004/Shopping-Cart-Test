import AddToCart from "./AddToCart";
import ProductImage from "./ProductImage";
import ProductQuantity from "./ProductQuantity";
import ProductTitle from "./ProductTitle";
import { useState } from "react";

export default function ProductCard({id, imageUrl, title, cartCount, setCartCount, cartItems, setCartItems}){

    const [productCount, setProductCount] = useState(0); // the state to keep track of the product count for specific product card


    return (
        <article className="flex flex-col gap-4 bg-cyan-700 p-6 rounded-2xl">
            <ProductImage imageUrl={imageUrl}/>
            <ProductTitle title={title}/>
            <ProductQuantity productCount={productCount} setProductCount={setProductCount}/>
            <AddToCart title={title} id={id} cartCount={cartCount} setCartCount={setCartCount} productCount={productCount} setProductCount={setProductCount} cartItems={cartItems} setCartItems={setCartItems}/>
        </article>
    )

}
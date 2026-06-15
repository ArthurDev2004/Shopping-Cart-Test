import { useEffect } from "react";
import ProductCard from "./ProductCard";
import { useState } from "react";
import { useOutletContext } from "react-router";

export default function Shop(){

    const [cartCount, setCartCount, cartItems, setCartItems, items, setItems] = useOutletContext(); // will get the context which is pretty much passing props in terms of the page routing scenario

    // make request to api for the products
    useEffect(() =>{

        async function getData()
        {
            const response = await fetch("https://fakestoreapi.com/products"); 
            const products = await response.json(); 

            // need to update the state with the new items 
            setItems([...products]); // spread operator will return objects which will be used to create the new array for the state 

            
        }

        getData(); 

    }, [])



    return (
        <div className="grid grid-cols-4 gap-2.5 m-1.5">
            {items.map((product) => { return <ProductCard key={product.id} id={product.id} imageUrl={product.image} title={product.title} cartCount={cartCount} setCartCount={setCartCount} cartItems={cartItems} setCartItems={setCartItems}/>})}
        </div>
    );

}
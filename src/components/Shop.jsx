import { useEffect } from "react";
import ProductCard from "./ProductCard";
import { useState } from "react";


export default function Shop({cartCount, setCartCount}){

    const [items, setItems] = useState([]); 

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
            {items.map((product) => { return <ProductCard key={product.id} imageUrl={product.image} title={product.title}/>})}
        </div>
    );

}
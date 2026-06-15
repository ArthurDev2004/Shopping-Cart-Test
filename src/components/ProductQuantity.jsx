import { useState } from "react"

export default function ProductQuantity({productCount, setProductCount}){


    const handlePlusOnClick = () => {

        setProductCount(productCount+1); // it will increment the product count by 1 when plus is clicked

    }

    const handleMinusClick = () => {
        
        if (productCount === 0)
            return; 

        setProductCount(productCount-1); // decrement product count

    }


    const handleNumberInput = (event) => {

        if (event.target.value === "")
        {
            setProductCount(0); 
        }
        else{

        setProductCount(Number(event.target.value)); // update the productCount state, which is in turn being the value, convert the value to a number so it sets the correct type for the state


        }

        

    }


    return (
        <div className="flex flex-row justify-between p-2">
            <input className="w-18 cursor-pointer text-blue-800 text-center text-2xl caret-transparent" onChange={handleNumberInput} value={productCount}/>
            <div className="flex flex-row gap-3.5">
                <button className="bg-blue-800 text-white hover:bg-white hover:text-blue-800 p-4 rounded-full h-2 w-2 flex justify-center items-center cursor-pointer" onClick={handleMinusClick}>-</button>
                <button className="bg-blue-800 text-white  hover:bg-white hover:text-blue-800 p-4 rounded-full h-2 w-2 flex justify-center items-center cursor-pointer" onClick={handlePlusOnClick}>+</button>
            </div>
        </div>
    )

}
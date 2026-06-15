import { useState } from "react"

export default function ProductQuantity(){

    const [productCount, setProdutCount] = useState(0); 

    const handlePlusOnClick = () => {

        setProdutCount(productCount+1); // it will increment the product count by 1 when plus is clicked

    }

    const handleMinusClick = () => {
        
        if (productCount === 0)
            return; 

        setProdutCount(productCount-1); // decrement product count

    }


    const handleNumberInput = (event) => {

        setProdutCount(event.target.value); // update the productCount state, which is in turn being the value 
        

    }


    return (
        <div className="flex flex-row justify-between p-2">
            <input className="w-18 cursor-pointer text-blue-800 text-center text-2xl" onChange={handleNumberInput} value={productCount}/>
            <div className="flex flex-row gap-3.5">
                <button className="bg-blue-800 text-white p-4 rounded-full h-2 w-2 flex justify-center items-center cursor-pointer" onClick={handleMinusClick}>-</button>
                <button className="bg-blue-800 text-white p-4 rounded-full h-2 w-2 flex justify-center items-center cursor-pointer" onClick={handlePlusOnClick}>+</button>
            </div>
        </div>
    )

}
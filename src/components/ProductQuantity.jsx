
export default function ProductQuantity(){

    return (
        <div className="flex flex-row justify-between p-2">
            <input className="w-18 cursor-pointer text-blue-800 text-center text-2xl" value={0}/>
            <div className="flex flex-row gap-3.5">
                <button className="bg-blue-800 text-white p-4 rounded-full h-2 w-2 flex justify-center items-center cursor-pointer">-</button>
                <button className="bg-blue-800 text-white p-4 rounded-full h-2 w-2 flex justify-center items-center cursor-pointer">+</button>
            </div>
        </div>
    )

}
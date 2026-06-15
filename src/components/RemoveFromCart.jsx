import { ShoppingCart } from "lucide-react";

export default function RemoveFromCart(){

    return (
        <button className="flex gap-2 p-3 bg-blue-800 rounded-xl text-white items-center justify-center cursor-pointer">Remove From Cart <ShoppingCart/></button>
    );
}
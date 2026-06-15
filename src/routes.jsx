import { createBrowserRouter } from "react-router";
import App from "./App";
import ProductCard from "./components/ProductCard";
import CartItem from "./components/CartItem";
import Home from "./components/Home";
import Shop from "./components/Shop";

export const routes = createBrowserRouter([
    {
        path: "/",
        element: <App/>,
        children: [
            {
                index: true,
                element: <Home/>
            },
            {
                path: "shop",
                element: <Shop/>
            },
            {
                path: "cart",
                element: <CartItem/>
            }
        ]
    }
]); 



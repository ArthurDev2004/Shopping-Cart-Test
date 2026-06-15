import { createBrowserRouter } from "react-router";
import App from "./App";
import ProductCard from "./components/ProductCard";
import CartItem from "./components/CartItem";
import Home from "./components/Home";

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
                element: <ProductCard imageUrl="https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Gianlorenzo_bernini%2C_la_capra_amaltea%2C_ante_1615_%28galleria_borghese%29.jpg/960px-Gianlorenzo_bernini%2C_la_capra_amaltea%2C_ante_1615_%28galleria_borghese%29.jpg" title="Greek Stuff"/>
            },
            {
                path: "cart",
                element: <CartItem/>
            }
        ]
    }
]); 



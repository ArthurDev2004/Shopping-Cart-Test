import ProductImage from "./ProductImage";
import ProductQuantity from "./ProductQuantity";
import ProductTitle from "./ProductTitle";
import RemoveFromCart from "./RemoveFromCart";

// will be the item that user will see when on the cart page
export default function CartItem(){


    return (
        <article className="flex flex-row w-1/5 items-center gap-4">
            <ProductImage imageUrl="https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Gianlorenzo_bernini%2C_la_capra_amaltea%2C_ante_1615_%28galleria_borghese%29.jpg/960px-Gianlorenzo_bernini%2C_la_capra_amaltea%2C_ante_1615_%28galleria_borghese%29.jpg"/>
            <div className="flex flex-col">
                <ProductTitle title="Greek Stuff"/>
                <ProductQuantity/>
                <RemoveFromCart/>
            </div>
        </article>
    );

}
import AddToCart from "./AddToCart";
import ProductImage from "./ProductImage";
import ProductQuantity from "./ProductQuantity";
import ProductTitle from "./ProductTitle";

export default function ProductCard({imageUrl, title }){

    return (
        <article className="flex flex-col w-1/10 gap-4 bg-cyan-700 p-6 rounded-2xl">
            <ProductImage imageUrl={imageUrl}/>
            <ProductTitle title={title}/>
            <ProductQuantity/>
            <AddToCart/>
        </article>
    )

}
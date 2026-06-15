

export default function CartSummary({cartItems}){

  let count; 

  // this will be used to derive the cart items from the cart items state 
  if (cartItems.length === 0)
  {
    count = 0;
  }
  else 
  {
    count = cartItems.reduce((accumulator, item) => {
        return accumulator + item.quantity; 
      }, 0); 
  }


    return (
        <aside className="flex flex-col bg-amber-300 rounded-2xl items-center pt-2.5">
            <h1>Cart Summary</h1>
            <span className="text-blue-950 text-6xl">{count} items</span>
        </aside>
    )
}
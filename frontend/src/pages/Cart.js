import { Link } from "react-router-dom";

function Cart({ cart, addToCart, decreaseQuantity, removeFromCart }) {
  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-0">
      <h1 className="text-3xl font-bold text-gray-900 mb-8 tracking-tight">Shopping Cart</h1>
      
      {cart.length === 0 ? (
        <div className="border border-gray-200 p-16 text-center bg-gray-50 flex flex-col items-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-6 text-sm">Looks like you haven't added anything to your cart yet.</p>
          <Link to="/" className="bg-black text-white px-6 py-2.5 text-sm font-medium hover:bg-gray-800 transition-colors">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-grow">
            <div className="border-t border-gray-200">
            {cart.map((item) => (
              <div key={item._id} className="py-6 border-b border-gray-200 flex items-center gap-6">
                <div className="w-24 h-24 bg-white p-2 border border-gray-100 flex items-center justify-center shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                </div>
                <div className="flex-grow">
                  <div className="text-[10px] uppercase tracking-widest text-gray-400 mb-1 font-bold">{item.category}</div>
                  <h3 className="font-semibold text-sm text-gray-900">{item.name}</h3>
                </div>

                <div className="flex items-center border border-gray-300 rounded-sm overflow-hidden h-8">
                  <button onClick={() => decreaseQuantity(item._id)} className="w-8 h-full flex items-center justify-center hover:bg-gray-100 font-bold text-gray-600 transition-colors">-</button>
                  <span className="w-10 text-center font-medium text-xs text-gray-900 select-none bg-white">{item.qty}</span>
                  <button onClick={() => addToCart(item)} className="w-8 h-full flex items-center justify-center hover:bg-gray-100 font-bold text-gray-600 transition-colors">+</button>
                </div>

                <div className="font-bold text-sm text-gray-900 w-24 text-right tracking-tight">
                  ${(item.price * item.qty).toLocaleString()}
                </div>
                <button
                  onClick={() => removeFromCart(item._id)}
                  className="text-gray-300 hover:text-black p-2 transition-colors ml-2"
                  title="Remove item"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
            </div>
          </div>
          
          <div className="w-full lg:w-80 shrink-0">
            <div className="bg-gray-50 border border-gray-200 p-6 sticky top-24">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h3>
              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({cartCount} items)</span>
                  <span className="font-medium text-gray-900">${total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="text-gray-900 font-medium tracking-wide text-[10px] uppercase mt-0.5">Calculated in checkout</span>
                </div>
                <div className="border-t border-gray-200 pt-3 mt-3 flex justify-between items-center">
                  <span className="font-bold text-gray-900">Total</span>
                  <span className="font-bold text-lg text-gray-900 tracking-tight">${total.toLocaleString()}</span>
                </div>
              </div>
              <button className="w-full bg-black hover:bg-gray-800 text-white py-3 font-medium text-sm transition-colors rounded-sm">
                Checkout securely
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;

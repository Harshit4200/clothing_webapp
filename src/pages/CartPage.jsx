import React from 'react';
// 1. Import the hooks we need from React-Redux
import { useSelector, useDispatch } from 'react-redux';
// 2. Import the actions we created in our cartSlice
import { removeItem, updateQuantity } from '../store/features/cartSlice';
// 3. Import Link to navigate
import { Link } from 'react-router-dom';
import { X, Plus, Minus } from 'lucide-react'; // Icons

const CartPage = () => {
  // 4. Get the 'dispatch' function to send actions
  const dispatch = useDispatch();

  // 5. Use `useSelector` to read the `items` array from our `cart` state
  const cartItems = useSelector((state) => state.cart.items);

  // --- Helper Functions to Dispatch Actions ---
  const handleRemoveItem = (id) => {
    dispatch(removeItem(id));
  };

  const handleUpdateQuantity = (id, newQuantity) => {
    if (newQuantity >= 1) {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };
  
  // --- Calculations ---
  const subtotal = cartItems.reduce((acc, item) => {
    return acc + item.price * item.quantity;
  }, 0);
  
  // For this project, shipping is free or a flat rate
  const shippingFee = subtotal > 50 ? 0 : 5;
  const total = subtotal + shippingFee;

  // --- 6. Handle the "Empty Cart" Case ---
  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <h2 className="text-2xl font-semibold text-gray-800">Your cart is empty</h2>
        <p className="mt-2 text-gray-500">Looks like you haven't added anything yet.</p>
        <Link
          to="/products"
          className="mt-6 rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          Go Shopping
        </Link>
      </div>
    );
  }

  // --- 7. Render the Cart if it has items ---
  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
      {/* Column 1: Cart Items */}
      <div className="lg:col-span-2">
        <h1 className="mb-6 text-3xl font-bold text-gray-900">Your Cart</h1>
        <ul className="divide-y divide-gray-200">
          {cartItems.map((item) => (
            <li key={item.id} className="flex py-6">
              {/* Image */}
              <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-contain object-center"
                />
              </div>

              {/* Details */}
              <div className="ml-4 flex flex-1 flex-col">
                <div>
                  <div className="flex justify-between text-base font-medium text-gray-900">
                    <h3>
                      <Link to={`/product/${item.id}`}>{item.title}</Link>
                    </h3>
                    <p className="ml-4">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
                
                {/* Quantity and Remove */}
                <div className="flex flex-1 items-end justify-between text-sm">
                  {/* Quantity Input */}
                  <div className="flex items-center rounded border border-gray-300">
                    <button 
                      onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                      className="p-1.5 text-gray-500 hover:bg-gray-100"
                    >
                      <Minus size={16} />
                    </button>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => handleUpdateQuantity(item.id, parseInt(e.target.value, 10))}
                      className="w-12 border-none p-1.5 text-center text-sm focus:ring-0"
                      min="1"
                    />
                    <button 
                      onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                      className="p-1.5 text-gray-500 hover:bg-gray-100"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  
                  {/* Remove Button */}
                  <div className="flex">
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(item.id)}
                      className="flex items-center font-medium text-red-600 hover:text-red-500"
                    >
                      <X size={16} className="mr-1" /> Remove
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Column 2: Order Summary */}
      <div className="lg:col-span-1">
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-6">
          <h2 className="mb-4 text-lg font-medium text-gray-900">Order Summary</h2>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <p>Subtotal</p>
              <p>${subtotal.toFixed(2)}</p>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <p>Shipping</p>
              <p>${shippingFee.toFixed(2)}</p>
            </div>
          </div>
          
          <div className="mt-4 border-t border-gray-200 pt-4">
            <div className="flex justify-between text-base font-medium text-gray-900">
              <p>Total</p>
              <p>${total.toFixed(2)}</p>
            </div>
          </div>
          
          <Link
            to="/checkout" // This page doesn't exist yet, but we'll build it!
            className="mt-6 block w-full rounded-md border border-transparent bg-blue-600 px-4 py-3 text-center text-base font-medium text-white shadow-sm hover:bg-blue-700"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CartPage;

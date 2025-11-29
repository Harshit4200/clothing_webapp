import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { clearCart } from '../store/features/cartSlice';

// A simple reusable component for form inputs
const FormInput = ({ label, id, register, errors, ...props }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-gray-700">
      {label}
    </label>
    <div className="mt-1">
      <input
        id={id}
        {...register(id)}
        {...props}
        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
      />
      {errors[id] && (
        <p className="mt-1 text-sm text-red-600">{errors[id].message}</p>
      )}
    </div>
  </div>
);

const CheckoutPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);
  
  // --- React Hook Form Setup ---
  const { register, handleSubmit, formState: { errors } } = useForm({
    // We can set default validation rules here if needed
    // Example: email: { required: "Email is required" }
  });

  // --- Calculations ---
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shippingFee = subtotal > 50 ? 0 : 5;
  const total = subtotal + shippingFee;

  // --- Form Submission Logic ---
  const onSubmit = (data) => {
    // In a real app, this is where you'd send the `data` (form info)
    // and `cartItems` to a payment processor (like Stripe).
    
    // For our project, we will:
    // 1. Log the data to the console
    console.log('Order Submitted:', {
      customerDetails: data,
      orderItems: cartItems,
      total: total.toFixed(2),
    });
    
    // 2. Clear the cart
    dispatch(clearCart());
    
    // 3. Redirect to a "Confirmation" page (which we'll build next)
    // We pass the order data as "state" to the next page
    navigate('/confirmation', { 
      state: { 
        customerName: data.firstName || 'Customer', 
        total: total.toFixed(2) 
      } 
    });
  };

  if (cartItems.length === 0) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-semibold">Your cart is empty.</h2>
        <p className="mt-2 text-gray-500">You can't check out with an empty cart.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-12 lg:grid-cols-2">
      
      {/* --- Column 1: Shipping & Payment Form --- */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Contact Information</h2>
        <div className="mt-4 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">
          <div className="sm:col-span-2">
            <FormInput 
              label="Email address" 
              id="email"
              type="email"
              register={register} 
              errors={errors} 
              required
            />
          </div>
          
          <h2 className="text-2xl font-semibold text-gray-900 sm:col-span-2 mt-6">Shipping Address</h2>
          <FormInput label="First name" id="firstName" register={register} errors={errors} required />
          <FormInput label="Last name" id="lastName" register={register} errors={errors} required />
          <div className="sm:col-span-2">
            <FormInput label="Address" id="address" register={register} errors={errors} required />
          </div>
          <div className="sm:col-span-2">
            <FormInput label="Apartment, suite, etc. (Optional)" id="apartment" register={register} errors={errors} />
          </div>
          <FormInput label="City" id="city" register={register} errors={errors} required />
          <FormInput label="State / Province" id="state" register={register} errors={errors} required />
          <FormInput label="ZIP / Postal code" id="zip" register={register} errors={errors} required />
          
          <h2 className="text-2xl font-semibold text-gray-900 sm:col-span-2 mt-6">Payment Details</h2>
          <div className="sm:col-span-2">
            <FormInput label="Card number" id="cardNumber" register={register} errors={errors} required />
          </div>
          <FormInput label="Name on card" id="nameOnCard" register={register} errors={errors} required />
          <FormInput label="Expiration date (MM/YY)" id="expiry" register={register} errors={errors} required />
          <FormInput label="CVC" id="cvc" register={register} errors={errors} required />
        </div>
      </div>

      {/* --- Column 2: Order Summary --- */}
      <div className="lg:mt-0">
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-6">
          <h2 className="mb-4 text-lg font-medium text-gray-900">Order Summary</h2>
          
          <ul className="divide-y divide-gray-200">
            {cartItems.map((item) => (
              <li key={item.id} className="flex py-4">
                <img src={item.image} alt={item.title} className="h-16 w-16 rounded-md object-contain" />
                <div className="ml-4 flex flex-1 flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-gray-800">{item.title}</h4>
                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-medium text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </li>
            ))}
          </ul>
          
          <div className="mt-4 space-y-2 border-t border-gray-200 pt-4">
            <div className="flex justify-between text-sm text-gray-600">
              <p>Subtotal</p>
              <p>${subtotal.toFixed(2)}</p>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <p>Shipping</p>
              {/* This was the line with the error. It's now fixed. */}
              <p>${shippingFee.toFixed(2)}</p>
            </div>
          </div>
          
          <div className="mt-4 border-t border-gray-200 pt-4">
            <div className="flex justify-between text-base font-medium text-gray-900">
              <p>Total</p>
              <p>${total.toFixed(2)}</p>
            </div>
          </div>
          
          <button
            type="submit"
            className="mt-6 w-full rounded-md border border-transparent bg-blue-600 px-4 py-3 text-base font-medium text-white shadow-sm hover:bg-blue-700"
          >
            Place Order
          </button>
        </div>
      </div>
    </form>
  );
};

export default CheckoutPage;
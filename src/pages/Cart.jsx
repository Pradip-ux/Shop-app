import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import CartItem from "../components/CartItem";

const Cart = () => {
  const { cart } = useSelector((state) => state);
  console.log(cart)
  const [Totalamount, setTotalamount] = useState(0);

  useEffect(() => {
    const total = cart?.reduce((acc, curr) => acc + curr.price, 0) || 0;
    setTotalamount(total);
  }, [cart]);

  return (
    <div className="min-h-[85vh] bg-gray-50/50 py-10 font-sans">
      {cart.length > 0 ? (
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 lg:flex-row lg:px-8">
          
          {/* Left: Cart Items List */}
          <div className="flex-1 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-gray-900">
              Shopping Cart ({cart.length})
            </h2>
            <div className="flex flex-col">
              {cart.map((item, index) => (
                <CartItem key={item.id} item={item} itemIndex={index} />
              ))}
            </div>
          </div>

          {/* Right: Premium Summary Card */}
          <div className="w-full lg:w-[380px]">
            <div className="sticky top-24 flex flex-col justify-between rounded-2xl border border-gray-100 bg-white p-6 shadow-sm min-h-[340px]">
              
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-emerald-600">
                  Your Cart
                </p>
                <h3 className="-mt-1 text-3xl font-extrabold text-gray-900 uppercase">
                  Summary
                </h3>
                <div className="mt-6 flex justify-between border-b border-gray-100 pb-3 text-sm text-gray-600">
                  <span>Total items</span>
                  <span className="font-semibold text-gray-900">{cart.length}</span>
                </div>
              </div>

              <div className="mt-8">
                <div className="mb-4 flex items-baseline justify-between">
                  <span className="text-base font-medium text-gray-700">Total Amount</span>
                  <span className="text-2xl font-black text-gray-900">
                    ${Totalamount.toFixed(2)}
                  </span>
                </div>
                
                <button className="w-full cursor-pointer rounded-xl bg-gray-900 py-3.5 text-sm font-semibold tracking-wide text-white shadow-md transition-all duration-200 hover:bg-gray-800 hover:shadow-lg active:scale-[0.99]">
                  Checkout Now
                </button>
              </div>

            </div>
          </div>

        </div>
      ) : (
        // Premium Styled Empty State
        <div className="flex h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
          <div className="rounded-full bg-gray-100 p-4">
            <svg
              className="h-10 w-10 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Your cart is empty</h1>
            <p className="mt-1 text-sm text-gray-500">
              Looks like you haven't added anything to your cart yet.
            </p>
          </div>
          <NavLink to="/">
            <button className="cursor-pointer rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-emerald-500 hover:shadow-md">
              Shop Now
            </button>
          </NavLink>
        </div>
      )}
    </div>
  );
};

export default Cart;
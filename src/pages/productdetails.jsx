import React from "react";
import { useLocation, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { add, remove } from "../redux/Slices/CartSlice";
import toast from "react-hot-toast";

export const Productdetail = () => {
  const location = useLocation();
  const post = location.state;
  const { id } = useParams();
  const dispatch = useDispatch();

  if (!post) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center font-sans text-gray-500">
        <h2 className="text-xl font-medium tracking-wide">No product data found</h2>
      </div>
    );
  }
  
  const AddCart = () => {
    dispatch(add(post));
    toast.success("Item Added to Cart");
  };

  const removeCart = () => {
    dispatch(remove(post.id));
    toast.error("Item Removed from Cart");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 font-sans antialiased sm:px-6 lg:px-8">
      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
        
        {/* Left Column: Image Showcase */}
        <div className="flex items-center justify-center rounded-2xl bg-zinc-50 p-8 md:p-12 transition-all duration-300 hover:bg-zinc-100/70">
          <div className="aspect-square w-full max-w-[420px] mix-blend-multiply">
            <img 
              src={post.image} 
              alt={post.title} 
              className="h-full w-full object-contain filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.04)] transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>

        {/* Right Column: Premium Product Info */}
        <div className="flex flex-col justify-center">
          {/* Category */}
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
            {post.category}
          </span>
          
          {/* Title */}
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900 md:text-4xl lg:text-5xl">
            {post.title || "Premium Identity Item"}
          </h1>
          
          {/* Price */}
          <p className="mt-4 text-2xl font-medium text-zinc-900">
            ${post.price}
          </p>
          
          {/* Divider */}
          <div className="my-6 h-[1px] w-full bg-zinc-200" />
          
          {/* Description */}
          <p className="text-base leading-relaxed text-zinc-600 lg:text-lg">
            {post.description}
          </p>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <button 
              onClick={AddCart}
              className="flex-1 rounded-xl bg-zinc-900 px-6 py-4 text-sm font-semibold tracking-wide text-white transition-all duration-200 hover:bg-zinc-800 hover:shadow-lg active:scale-[0.98]"
            >
              Add to Cart
            </button>
            
            <button 
              onClick={removeCart}
              className="flex-1 rounded-xl border border-zinc-200 bg-white px-6 py-4 text-sm font-semibold tracking-wide text-zinc-600 transition-all duration-200 hover:border-red-200 hover:bg-red-50 hover:text-red-600 active:scale-[0.98]"
            >
              Remove Item
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
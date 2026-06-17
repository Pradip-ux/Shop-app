import React from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { add, remove } from "../redux/Slices/CartSlice";
import { useNavigate } from "react-router-dom";

const Product = ({ post }) => {
  const { cart } = useSelector((state) => state);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const AddCart = () => {
    dispatch(add(post));
    toast.success("Item Added to Cart");
  };

  const removeCart = () => {

    dispatch(remove(post.id));
    toast.error("Item Removed from Cart");

  };

  // Luxury cards keep text short and let the visuals speak
  const shortDescription =
    post.description.length > 75
      ? post.description.substring(0, 75) + "..."
      : post.description;

  const isItemInCart = cart.some((p) => p.id === post.id);

  return (
    <div className="group relative flex w-full max-w-[310px] flex-col overflow-hidden rounded-xl border
     border-neutral-100 bg-white p-4 font-sans transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]
      hover:border-neutral-200 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)]" >

      {/* Aspect-Square Image Showcase */}
      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-neutral-50/80
       p-6 flex items-center justify-center"  onClick={() => navigate(`/detail/${post.id}`, { state: post })}>
        {/* Subtle Category Badge */}
        {post.category && (
          <span className="absolute top-3 left-3 z-10 rounded bg-white/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-neutral-500 shadow-sm backdrop-blur-sm">
            {post.category}
          </span>
        )}

        <img
          src={post.image}
          alt={post.title}
          className="max-h-[90%] max-w-full object-contain mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
        />
      </div>

      {/* Narrative Section */}
      <div className="mt-5 flex flex-1 flex-col justify-between">
        <div>
          <h2
            className="line-clamp-1 text-sm font-semibold tracking-tight text-neutral-900 transition-colors 
  duration-300 cursor-pointer group-hover:text-neutral-800"
            // ✅ FIXED
          >
            {post.title}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-neutral-400 line-clamp-2">
            {shortDescription}
          </p>
        </div>

        {/* Price & Actions Execution */}
        <div className="mt-6 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Price</span>
            <span className="text-base font-bold text-neutral-900 tracking-tight">
              ${post.price}
            </span>
          </div>

          {isItemInCart ? (
            <button
              className="group/btn relative cursor-pointer overflow-hidden rounded-lg border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-neutral-800 transition-all duration-300 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
              onClick={removeCart}
            >
              <span className="flex items-center gap-1">
                Remove
              </span>
            </button>
          ) : (
            <button
              className="cursor-pointer rounded-lg bg-neutral-900 px-4 py-2 text-xs font-semibold tracking-wide text-white transition-all duration-300 hover:bg-neutral-800 shadow-sm hover:shadow active:scale-95"
              onClick={AddCart}
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Product;
import React from "react";
import { MdOutlineDelete } from "react-icons/md";
import { useDispatch } from "react-redux";
import { remove } from "../redux/Slices/CartSlice";
import toast from "react-hot-toast";

const CartItem = ({ item,itemIndex }) => {
  const dispatch = useDispatch();

  const removeCart = () => {
    dispatch(remove(item.id));
    toast.error("Item Removed from Cart");
  };

  // Truncate long descriptions to keep the list layout clean
  const shortDescription =
    item.description.length > 120
      ? item.description.substring(0, 120) + "..."
      : item.description;

  return (
    <div className="flex flex-col items-center justify-between gap-6 border-b border-gray-200 py-6 font-sans sm:flex-row">
      {/* Image Container */}
      <div className="flex h-[140px] w-[140px] shrink-0 items-center justify-center rounded-xl bg-gray-50 p-2">
        <img
          src={item.image}
          alt={item.title}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      {/* Content Section */}
      <div className="flex flex-1 flex-col gap-2 self-start sm:self-center">
        <h1 className="text-lg font-semibold text-gray-800 line-clamp-1">
          {item.title}
        </h1>
        <p className="text-sm leading-relaxed text-gray-500">
          {shortDescription}
        </p>
      </div>

      {/* Price and Actions */}
      <div className="flex w-full items-center justify-between sm:w-auto sm:flex-col sm:items-end sm:gap-6">
        <span className="text-xl font-bold text-gray-900">${item.price}</span>
        
        {/* Styled Interactive Delete Wrapper */}
        <button
          onClick={removeCart}
          className="group flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-rose-50 text-rose-600 transition-all duration-200 hover:bg-rose-600 hover:text-white"
          aria-label="Remove item"
        >
          <MdOutlineDelete className="text-xl transition-transform group-hover:scale-110" />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
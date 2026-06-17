import React from "react";
import logo from "../assets/logo.png";
import { FaCartShopping } from "react-icons/fa6";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux"; // Hook to grab the real-time cart count

const Navbar = () => {
  // Access the state to pull the live item count for a premium badge dynamic look
  const { cart } = useSelector((state) => state);

  return (
    <nav className="sticky top-0 z-50 w-full bg-slate-900 shadow-md backdrop-blur-md bg-opacity-95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo Section */}
        <NavLink to="/" className="flex items-center transition-opacity hover:opacity-90">
          <img 
            src={logo} 
            alt="Logo" 
            className="h-10 w-auto object-contain" 
          />
        </NavLink>

        {/* Navigation Links */}
        <div className="flex items-center gap-8 font-sans text-sm font-medium tracking-wide">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `transition-colors duration-200 hover:text-emerald-400 ${
                isActive ? "text-emerald-400" : "text-slate-100"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `relative p-2 transition-colors duration-200 hover:text-emerald-400 ${
                isActive ? "text-emerald-400" : "text-slate-100"
              }`
            }
          >
            <FaCartShopping className="text-xl" />
            
            {/* Live Premium Cart Notification Counter */}
            {cart.length > 0 && (
              <span className="absolute top-0 right-0 flex h-5 w-5 animate-bounce items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-white shadow-sm">
                {cart.length}
              </span>
            )}
          </NavLink>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
import { configureStore } from "@reduxjs/toolkit";
// import { counterslice } from "./Slices/counterslice";
import { CartSlice } from "./Slices/CartSlice";

export const store = configureStore({
    reducer:{
        cart: CartSlice.reducer,
        // counter:counterslice.reducer
    }
});
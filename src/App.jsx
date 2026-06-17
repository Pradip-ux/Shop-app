import React from "react";
// import { Counter } from "./components/counter";
import Navbar from "./components/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import { Productdetail } from "./pages/productdetails";

const App = () => {
  return (<div>
       <div>
        <Navbar/>

       </div>
       <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/detail/:id" element={<Productdetail />} />
       </Routes>
  </div>)
};

export default App;

import React, { useEffect, useState } from "react";
import Spinner from "../components/Spinner";
import Product from "../components/Product";

const Home = () => {
  const [loading, setloading] = useState(false);
  const [posts, setposts] = useState([]);

  const API_URL = "https://fakestoreapi.com/products";

  async function fetchProductData() {
    setloading(true);
    try {
      const result = await fetch(API_URL);
      const data = await result.json();
      setposts(data);
    } catch (error) {
      console.log(error);
    }
    setloading(false);
  }

  useEffect(() => {
    fetchProductData();
  }, []);

  return (
    <div className="min-h-[80vh] w-full bg-gray-50/50 px-4 py-10 sm:px-6 lg:px-8">
      {loading ? (
        // Premium centered loading state
        <div className="flex h-[60vh] w-full items-center justify-center">
          <Spinner />
        </div>
      ) : posts.length > 0 ? (
        // Modern, responsive grid layout for the product list
        <div className="mx-auto grid max-w-7xl grid-cols-1 justify-items-center gap-x-6 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {posts.map((post) => (
            <Product key={post.id} post={post} />
          ))}
        </div>
      ) : (
        // Polished "No Data" empty state
        <div className="flex h-[50vh] w-full flex-col items-center justify-center gap-2">
          <p className="font-sans text-xl font-medium text-gray-900">
            No Products Found
          </p>
          <p className="font-sans text-sm text-gray-500">
            Please check back later or try refreshing the page.
          </p>
        </div>
      )}
    </div>
  );
};

export default Home;
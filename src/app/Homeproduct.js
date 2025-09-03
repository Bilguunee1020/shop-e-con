"use client";
import { Button } from "@/components/ui/button";

import { ProductList } from "./ProductList";
import React, { useState, useEffect } from "react";
import { Under } from "./Under";

export const Homeproduct = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
      });
  }, []);
  return (
    <div>
      <div className="flex justify-center items-center flex-col mt-30">
        <h1 className="font-bold text-4xl inline-block px-2">
          Featured Products
        </h1>
        <p className="text-gray-600 text-2xl mt-2">
          Check out our most popular items that customers love.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-10 mt-10 max-w-400 mx-auto">
        {products.slice(0, 4).map((product) => (
          <div
            key={product.id}
            className="p-4 transform scale-110 hover:scale-115 transition-transform duration-300 h-full"
          >
            <ProductList product={product} />
          </div>
        ))}
      </div>
      <div className="flex justify-center items-center mt-10 ">
        <Button
          variant="default"
          className="bg-black text-white transition-colors duration-300 hover:bg-gray-800 hover:text-gray-200"
        >
          View All Products
        </Button>
      </div>
      <Under />
    </div>
  );
};
